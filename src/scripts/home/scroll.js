const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0,
  target = 0,
  current = 0,
  last = 0;
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}
function step(now) {
  const dt = last ? Math.max(1, now - last) : 8;
  last = now;
  current += (target - current) * (1 - Math.exp(-dt / 96));
  const done = Math.abs(target - current) < 0.6;
  window.scrollTo({ top: done ? target : current, behavior: 'instant' });
  frame = done ? 0 : requestAnimationFrame(step);
}
window.addEventListener(
  'wheel',
  (e) => {
    if (
      reduced.matches ||
      e.defaultPrevented ||
      !e.cancelable ||
      e.ctrlKey ||
      e.shiftKey ||
      e.metaKey ||
      Math.abs(e.deltaX) >= Math.abs(e.deltaY) ||
      e.target.closest('.mast .links.open')
    )
      return stop();
    // Leave small pixel deltas (precision touchpads) to native momentum.
    if (!frame && e.deltaMode === 0 && Math.abs(e.deltaY) < 40) return;
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    const dy = e.deltaY * unit;
    if (!frame || Math.sign(target - current) !== Math.sign(dy)) target = current = scrollY;
    const end = document.scrollingElement.scrollHeight - innerHeight;
    target = Math.max(0, Math.min(end, target + dy));
    e.preventDefault();
    if (!frame) {
      last = 0;
      frame = requestAnimationFrame(step);
    }
  },
  { passive: false },
);
for (const event of ['pointerdown', 'touchstart', 'keydown', 'hashchange', 'resize', 'pagehide'])
  window.addEventListener(event, stop, { passive: true, capture: true });
reduced.addEventListener('change', stop);
