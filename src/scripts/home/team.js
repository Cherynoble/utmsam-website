const team = document.querySelector('#team'),
  stage = team.firstElementChild,
  track = stage.lastElementChild;
const scrollFactor = 1.75,
  ramp = 0.1;
let distance = 0,
  travel = 0;
function update() {
  if (!distance) return;
  const progress = Math.min(1, Math.max(0, -team.getBoundingClientRect().top / travel));
  // Ease at both ends while keeping a steady pace across the middle cards.
  const edge = Math.min(progress, 1 - progress);
  const eased = (edge < ramp ? (edge * edge) / (2 * ramp) : edge - ramp / 2) / (1 - ramp);
  const offset = distance * (progress <= 0.5 ? eased : 1 - eased);
  track.style.transform = 'translate3d(' + -offset + 'px,0,0)';
}
function measure() {
  distance =
    getComputedStyle(stage).position === 'sticky'
      ? Math.max(0, track.offsetWidth - stage.clientWidth)
      : 0;
  travel = Math.round(distance * scrollFactor);
  team.style.height = distance ? stage.offsetHeight + travel + 'px' : '';
  if (!distance) track.style.transform = '';
  update();
}
const observer = new ResizeObserver(measure);
observer.observe(stage);
observer.observe(track);
addEventListener('scroll', update, { passive: true });
addEventListener('pageshow', measure);
measure();
