const el = (id) => document.getElementById(id);
const track = el('eventTrack');
// Keep a full cycle on each side for native swipe and scroll snapping.
const cards = Array.from(track.children);
const count = cards.length;
function copyCycle() {
  return cards.map((card) => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    return copy;
  });
}
track.prepend(...copyCycle());
track.append(...copyCycle());
const cardX = (i) => track.children[i].offsetLeft - track.children[0].offsetLeft;
const nearest = () => Math.round((track.scrollLeft * count) / cardX(count));
let destination = null,
  settleTimer;
function centerCycle(index) {
  const middle = count + (((index % count) + count) % count);
  destination = null;
  if (Math.abs(track.scrollLeft - cardX(middle)) > 1)
    track.scrollTo({ left: cardX(middle), behavior: 'instant' });
}
centerCycle(0);
function settle() {
  clearTimeout(settleTimer);
  const index = nearest();
  if (index >= 0 && index < track.children.length && Math.abs(track.scrollLeft - cardX(index)) < 2)
    centerCycle(index);
  else destination = null;
}
track.addEventListener('scroll', () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 160);
});
track.addEventListener('scrollend', settle);
function moveEvent(dir) {
  let index = destination ?? nearest();
  if (
    index < 1 ||
    index >= track.children.length - 1 ||
    cardX(index + 1) > track.scrollWidth - track.clientWidth
  ) {
    centerCycle(index);
    index = nearest();
  }
  destination = index + dir;
  track.scrollTo({
    left: cardX(destination),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}
document
  .querySelectorAll('.eventControls button')
  .forEach((b, i) => (b.onclick = () => moveEvent(i ? 1 : -1)));
track.onkeydown = (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    moveEvent(e.key === 'ArrowRight' ? 1 : -1);
  }
};
const night = el('footer'),
  horizon = document.querySelector('.horizon');
new IntersectionObserver(([entry]) => night.classList.toggle('playing', entry.isIntersecting)).observe(
  night,
);
if (!CSS.supports('(animation-timeline:view()) and (animation-range:entry 100%)')) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const light = horizon.firstElementChild;
  function updateHorizon() {
    const r = horizon.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.min(innerHeight, r.height)));
    const scale =
      progress <= 0.27
        ? 0.028
        : progress < 0.55
          ? 0.028 + (0.152 * (progress - 0.27)) / 0.28
          : 0.18 + (0.82 * (progress - 0.55)) / 0.45;
    light.style.transform = reduced.matches ? 'none' : 'scaleY(' + scale + ')';
  }
  addEventListener('scroll', updateHorizon, { passive: true });
  addEventListener('resize', updateHorizon);
  reduced.addEventListener('change', updateHorizon);
  updateHorizon();
}
