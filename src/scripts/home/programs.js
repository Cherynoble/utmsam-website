const root = document.querySelector('#programs'),
  stage = root.firstElementChild;
const rows = [...root.querySelectorAll('.program-row')],
  art = root.querySelector('.program-art');
const canvas = art.querySelector('canvas'),
  ctx = canvas.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const pinned = () => getComputedStyle(stage).position === 'sticky';
let active = -1,
  mode = 0,
  visible = false,
  frame,
  swap;
const originals = document.querySelectorAll('#eventTrack article img');
const prints = [2, 1, 0].map((index) => {
  const layer = document.createElement('div');
  layer.className = 'print';
  layer.append(originals[index].cloneNode(false));
  art.append(layer);
  return layer;
});
let started = 0;
function select(i) {
  if (active === i) return;
  active = i;
  rows.forEach((row, j) => {
    row.classList.toggle('active', i === j);
    row.firstElementChild.setAttribute('aria-expanded', String(i === j));
    row.lastElementChild.inert = i !== j;
  });
  clearTimeout(swap);
  canvas.style.opacity = 0;
  swap = setTimeout(
    () => {
      mode = i;
      prints.forEach((layer, j) => layer.classList.toggle('current', i === j));
      started = performance.now();
      art.dataset.mode = i;
      draw(performance.now());
      canvas.style.opacity = i === 0 ? 1 : 0;
      if (visible) art.dispatchEvent(new CustomEvent('programchange', { detail: prints[i] }));
    },
    reduced.matches || !visible ? 0 : 240,
  );
}
function sync() {
  if (!pinned()) {
    root.style.setProperty('--fill', 1);
    return;
  }
  const progress = Math.max(
    0,
    Math.min(1, -root.getBoundingClientRect().top / (root.offsetHeight - stage.offsetHeight)),
  );
  const i = Math.min(2, Math.floor(progress * 3));
  select(i);
  root.style.setProperty('--fill', 0.12 + 0.88 * (progress * 3 - i));
}
rows.forEach(
  (row, i) =>
    (row.firstElementChild.onclick = () => {
      select(i);
      if (pinned())
        window.scrollBy({
          top:
            root.getBoundingClientRect().top +
            ((root.offsetHeight - stage.offsetHeight) * (i + 0.12)) / 3,
          behavior: 'instant',
        });
    }),
);
addEventListener('scroll', sync, { passive: true });
addEventListener('resize', sync);
reduced.addEventListener('change', () => {
  sync();
  draw(performance.now());
});
select(0);
sync();
const ink = '#fff8eeeb',
  faint = '#fffaf3ae';
const project = ([x, y, z]) => [300 + 42 * (x - y), 224 + 24 * (x + y) - 48 * z];
function stroke(points, color = ink, fill = null) {
  ctx.beginPath();
  for (const point of points) ctx.lineTo(...project(point));
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = color;
  ctx.stroke();
}
// Three visible faces, with the far edges hidden by the block.
function block([x, y, z], width, height = width, color = ink) {
  const a = width / 2,
    b = height / 2;
  const ring = (h) =>
    [
      [-a, -a],
      [a, -a],
      [a, a],
      [-a, a],
    ].map(([u, v]) => [x + u, y + v, z + h]);
  const top = ring(b),
    base = ring(-b);
  const shade = ['#471708a8', '#05271fc9', '#282634'][mode];
  stroke([top[0], top[1], base[1], base[2], base[3], top[3]], color, shade);
  stroke([top[1], top[2], top[3]], color);
  stroke([top[2], base[2]], color);
}
function pipe(a, b, r = 0.12) {
  const axis = a.findIndex((v, i) => v !== b[i]);
  for (const d of [-1, 1])
    for (const e of [-1, 1]) {
      const offset = (p) => p.map((n, i) => n + (i === axis ? 0 : i === (axis + 1) % 3 ? d * r : e * r));
      stroke([offset(a), offset(b)], faint);
    }
}
function network(t) {
  ctx.save();
  ctx.translate(300, 234);
  ctx.scale(0.68, 0.68);
  ctx.translate(-300, -224);
  ctx.lineWidth /= 0.8;
  const nodes = [],
    lights = new Map();
  const height = 1.55;
  for (const z of [-height, height]) {
    const corners = [
      [-2, -2, z],
      [2, -2, z],
      [-2, 2, z],
      [2, 2, z],
    ];
    for (const [i, j] of [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
    ])
      pipe(corners[i], corners[j]);
    for (const p of corners) {
      nodes.push(p);
      if (z > 0) pipe(p, [p[0], p[1], -z]);
    }
    pipe([-1, -1, z / 2], [1, -1, z / 2], 0.065);
    nodes.push([-1, -1, z / 2], [1, -1, z / 2]);
  }
  pipe(nodes[5], nodes[11], 0.065);
  function signal(route, phase) {
    const step = Math.floor(phase),
      u = phase - step;
    const a = nodes[route[step % route.length]],
      b = nodes[route[(step + 1) % route.length]];
    const at = (f) => a.map((v, i) => v + (b[i] - v) * f);
    lights.set(a, Math.max(lights.get(a) || 0, Math.exp(-6 * u)));
    lights.set(b, Math.max(lights.get(b) || 0, Math.pow(u, 5)));
    ctx.save();
    ctx.setLineDash([]);
    ctx.shadowColor = '#ffad45';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 3.2;
    const tail = at(Math.max(0, u - 0.34)),
      head = at(u);
    const beam = ctx.createLinearGradient(...project(tail), ...project(head));
    beam.addColorStop(0, '#ffad5000');
    beam.addColorStop(1, '#fff6ce');
    stroke([tail, head], beam);
    ctx.beginPath();
    ctx.arc(...project(head), 4.2, 0, Math.PI * 2);
    ctx.fillStyle = '#fffbe8';
    ctx.fill();
    ctx.restore();
  }
  signal([6, 7, 9, 8, 6, 0, 2, 3, 1, 0], t * 1.15);
  signal([3, 9, 7, 1, 3, 2, 8, 9], t * 1.15 + 0.46);
  signal([10, 11, 5, 4, 5, 11], t * 1.65 + 0.25);
  nodes
    .sort((a, b) => a.reduce((x, y) => x + y) - b.reduce((x, y) => x + y))
    .forEach((p) => {
      const energy = lights.get(p) || 0;
      const width = Math.abs(p[0]) === 2 ? 0.88 : 0.46;
      ctx.save();
      ctx.shadowBlur = energy * 16;
      ctx.shadowColor = '#ffb658';
      block(p, width, width, energy > 0.25 ? '#fffad8' : ink);
      ctx.restore();
    });
  ctx.restore();
}
// Two pawns race to the same beacon, one square per turn.
const routes = [
  [
    [0, 6],
    [1, 6],
    [1, 5],
    [1, 4],
    [0, 4],
    [0, 3],
    [0, 2],
    [1, 2],
    [1, 1],
  ],
  [
    [6, 0],
    [6, 1],
    [5, 1],
    [5, 2],
    [4, 2],
    [3, 2],
    [3, 1],
    [3, 0],
    [2, 0],
    [1, 0],
    [1, 1],
  ],
];
const walls = [
  [0, 5],
  [1, 3],
  [2, 4],
  [2, 5],
  [4, 1],
  [5, 0],
  [4, 3],
  [3, 5],
  [5, 5],
  [6, 3],
  [2, 2],
];
function draw(now) {
  cancelAnimationFrame(frame);
  if (!visible) return;
  const w = canvas.width,
    h = canvas.height,
    s = Math.min(w / 600, h / 480);
  ctx.resetTransform();
  ctx.clearRect(0, 0, w, h);
  if (mode !== 0) return;
  ctx.translate(w / 2, h / 2);
  ctx.scale(s, s);
  ctx.translate(-300, -240);
  ctx.lineWidth = Math.max(1.2, canvas.width / art.clientWidth / s);
  ctx.setLineDash([4, 4]);
  const t = reduced.matches ? 5.99 : Math.max(0, now - started) / 1000;
  ctx.lineDashOffset = -((t * 3) % 8);
  network(t);
  if (!reduced.matches) frame = requestAnimationFrame(draw);
}
function refreshDiagram() {
  const ratio = Math.min(devicePixelRatio, 2);
  const w = Math.round(art.clientWidth * ratio),
    h = Math.round(art.clientHeight * ratio);
  if (!w || !h) return;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const rect = art.getBoundingClientRect();
  visible = rect.bottom > 0 && rect.top < innerHeight;
  draw(performance.now());
}
new ResizeObserver(refreshDiagram).observe(art);
canvas.addEventListener('contextrestored', refreshDiagram);
window.addEventListener('pageshow', refreshDiagram);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDiagram();
});
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  if (visible) started = performance.now();
  draw(performance.now());
}).observe(art);
