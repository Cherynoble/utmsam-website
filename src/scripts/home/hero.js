const canvas = document.querySelector('canvas'),
  ctx = canvas.getContext('2d', { alpha: false });
// Keep the narrow glass facets sharp horizontally. The vertical gradients
// are broad enough for the browser to interpolate between 48 samples.
const H = 48;
let W, img, columns;
function resize() {
  W = canvas.width = Math.min(2048, Math.round(innerWidth * devicePixelRatio * 1.25));
  canvas.height = H;
  img = ctx.createImageData(W, H);
  resumeAt = 0;
  const sx = Math.min(1, innerWidth / innerHeight / 1.77778);
  // Fixed glass facets. Only the reflected light moves across them.
  columns = Array.from({ length: W }, (_, i) => {
    const x = (i / W - 0.5) * sx + 0.5;
    const ridge = 47.25 * x + 0.58 * (x - 0.5) ** 2 + 0.4;
    const u = ridge - Math.floor(ridge),
      facet = 0.5 - u;
    return { x, facet, intensity: 1 + 0.36 * facet + 0.1 * bell(u * 21) - 0.055 * bell((1 - u) * 18) };
  });
  if (heroReady) requestFrame();
}
let heroReady = false, resumeAt = 0;
const bell = (x) => Math.exp(-x * x);
resize();
window.addEventListener('resize', resize);
const lut = Float32Array.from({ length: 4097 }, (_, i) => bell(i / 1024));
function glow(x) {
  return lut[Math.min(4096, Math.abs(x * 1024) | 0)];
}
const quietHero = matchMedia('(prefers-reduced-motion: reduce)');
let last = null,
  elapsed = 0,
  paused = false,
  heroVisible = true,
  heroFrame = 0;
// Reserve the main thread for scrolling on machines where drawing the
// background alone consumes a large part of a frame.
let drawCost = 0;
window.addEventListener('scroll', () => {
  if (heroVisible && drawCost > 6) resumeAt = performance.now() + 80;
}, { passive: true });
function requestFrame() {
  if (!heroFrame && heroVisible) heroFrame = requestAnimationFrame(draw);
}
function draw(now) {
  heroFrame = 0;
  if (!heroVisible) return;
  if (!paused && !quietHero.matches) {
    requestFrame();
    if (now < resumeAt) return;
    if (last !== null) elapsed += Math.min(40, now - last);
    last = now;
  } else {
    last = null;
  }
  const drawStart = performance.now();
  const t = (elapsed / 10400 + 0.36) % 1,
    pixels = img.data;
  const sy = Math.min(1, (1.77778 * innerHeight) / innerWidth);
  const angle = 2 * Math.PI * t;
  const center = 0.5 + (t - 0.5 + 0.018 * Math.sin(angle)) * 1.38;
  const lift = 0.355 + 0.012 * Math.cos(angle);
  for (let i = 0; i < W; i++) {
    const { x, facet, intensity } = columns[i];
    let dx = x - center;
    dx -= Math.round(dx / 1.38) * 1.38;
    const core = bell(dx / 0.209),
      halo = bell(dx / 0.32);
    const secondary = bell((Math.abs(dx) - 0.625) / 0.231);
    const highlight = lift + 1.17 * dx - 0.185 * facet;
    const top = 0.24 + 0.24 * Math.sin(dx * 4.553 - 2.7);
    const spill = 0.35 - 0.15 * Math.sin(dx * 4.553) - 0.1 * facet;
    for (let j = 0, k = i * 4; j < H; j++, k += 4 * W) {
      const y = ((j + 0.5) / H - 0.5) * sy + 0.5;
      const a = glow((y - highlight) * 6.85) * core;
      const b = glow((y - highlight) * 3.2) * halo;
      const c = glow((y - top - 0.08 * facet) * 2.64);
      const d = glow((y - spill) * 1.95) * secondary;
      const base =
        (66 + 78 * c + 72 * d + 24 * y + 22 * glow((y - 0.48) * 3)) * intensity -
        45 * halo * glow((y - highlight - 0.32) * 3.8);
      const l = a * 1.01 + 0.33 * b;

      pixels[k] = base + 193 * l;
      pixels[k + 1] = 0.35 * base - 22 + 42 * d + 215 * l;
      pixels[k + 2] = 0.044 * base + 1 + 9 * d + 125 * l * l * l;
      pixels[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  drawCost = performance.now() - drawStart;
}
heroReady = true;
requestFrame();
quietHero.addEventListener('change', requestFrame);
if ('IntersectionObserver' in window)
  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    last = null;
    if (heroVisible) requestFrame();
  }).observe(canvas);
window.addEventListener('keydown', (e) => {
  if (
    e.code === 'Space' &&
    e.target === document.body &&
    scrollY < innerHeight * 0.45 &&
    !quietHero.matches
  ) {
    e.preventDefault();
    if (e.repeat) return;
    paused = !paused;
    last = null;
    requestFrame();
  }
});
