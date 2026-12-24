function setupReveals() {
  const track = document.getElementById('eventTrack');
  const night = document.getElementById('footer');
  // Everything is visible in the base document. Only animate when it enters.
  if (!Element.prototype.animate || !window.IntersectionObserver) return;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const textEase = 'cubic-bezier(.32,0,.22,1)';
  const resolve = 'cubic-bezier(.215,.61,.355,1)',
    settle = 'cubic-bezier(.16,1,.3,1)';
  const live = new Set(),
    jobs = new Map(),
    seen = new WeakSet();
  const one = (s) => document.querySelector(s);
  // Shorten entrances during a fling. Never keep a moving card masked.
  const teamRow = one('.team-track');
  let prevY = scrollY,
    prevTime = performance.now(),
    fastUntil = 0;
  addEventListener(
    'scroll',
    () => {
      const now = performance.now();
      if (Math.abs(scrollY - prevY) > (Math.max(12, now - prevTime) * innerHeight) / 310) {
        fastUntil = now + 180;
        if (live.size) clear(teamRow);
      }
      prevTime = now;
      prevY = scrollY;
    },
    { passive: true },
  );
  function play(node, frames, duration, delay = 0, easing = resolve) {
    if (!node || quiet.matches || node.matches(':focus-within')) return;
    const a = node.animate(frames, { duration, delay, easing, fill: 'backwards' });
    live.add(a);
    a.onfinish = a.oncancel = () => live.delete(a);
  }
  function clear(scope) {
    for (const a of live) {
      const target = a.effect.target;
      if (scope.contains(target) || target.contains(scope)) a.cancel();
    }
  }
  document.addEventListener('focusin', (e) => clear(e.target));
  quiet.addEventListener('change', () => clear(document));
  addEventListener('pagehide', () => clear(document));
  const sharp = (node, delay = 0, blur = 4) =>
    play(
      node,
      [
        { filter: 'blur(' + blur + 'px)', opacity: 0, translate: '0 5px' },
        { filter: 'blur(0px)', opacity: 1, translate: '0 0' },
      ],
      1100,
      delay,
      textEase,
    );
  // Keep original breaks, whitespace, semantics and selectable text.
  function words(node, delay = 0, step = 55) {
    if (!node || quiet.matches) return;
    for (const child of [...node.childNodes]) {
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const parts = child.data.split(/(\s+)/).map((part) => {
        if (!part.trim()) return part;
        const span = document.createElement('span');
        span.textContent = part;
        span.className = 'motion-word';
        return span;
      });
      child.replaceWith(...parts);
    }
    node.querySelectorAll(':scope > .motion-word').forEach((word, i) => {
      play(
        word,
        [
          { opacity: 0, filter: 'blur(5px)' },
          { opacity: 1, filter: 'blur(0px)' },
        ],
        1150,
        delay + Math.min(i * step, 620),
        textEase,
      );
    });
  }
  function zoom(node, delay) {
    play(node, [{ scale: '1.095' }, { scale: '1' }], 1600, delay, settle);
  }
  function reveal(node, delay = 0) {
    play(
      node,
      [{ clipPath: 'inset(99% 0 0)' }, { clipPath: 'inset(0% 0 0)' }],
      1200,
      delay,
      'cubic-bezier(.77,0,.175,1)',
    );
    zoom(node.querySelector('img,.print.current'), delay);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const node = entry.target;
      if (!entry.isIntersecting || seen.has(node)) continue;
      seen.add(node);
      observer.unobserve(node);
      if (!quiet.matches) jobs.get(node)(entry);
    }
  });
  function watch(node, run) {
    jobs.set(node, run);
    observer.observe(node);
  }
  // A broad diagonal edge follows the light on the glass, without moving type.
  watch(one('main'), () => {
    const silk = 'cubic-bezier(.32,0,.16,1)';
    function light(node, duration, delay) {
      const mask = { maskImage: 'linear-gradient(119deg,#000 34%,#0003 66%)', maskSize: '320% 320%' };
      play(
        node,
        [
          { ...mask, maskPosition: '100% 100%', opacity: 0.42, filter: 'blur(2.4px)' },
          { ...mask, maskPosition: '0% 0%', opacity: 1, filter: 'blur(0px)' },
        ],
        duration,
        delay,
        silk,
      );
    }
    play(one('.mast nav'), [{ opacity: 0.28 }, { opacity: 1 }], 1080, 0, resolve);
    play(one('.logos'), [{ opacity: 0.18 }, { opacity: 1 }], 1050, 60, resolve);
    light(one('h1'), 1800, 75);
    light(one('main section p'), 1600, 350);
    document.querySelectorAll('main section aside a,main footer>*').forEach((item, i) => {
      play(
        item,
        [
          { opacity: 0.14, translate: '0 3px' },
          { opacity: 1, translate: '0 0' },
        ],
        1060,
        390 + i * 70,
        silk,
      );
    });
  });
  watch(one('#eventTitle'), () => {
    words(one('#eventTitle'));
    document.querySelectorAll('.eventControls button').forEach((b, i) => sharp(b, 120 + 60 * i));
  });
  // Animate the visible cycle only. Never restart a wipe on a loop or swipe.
  watch(track, () => {
    const bounds = track.getBoundingClientRect();
    const visible = [...track.children].filter((card) => {
      const r = card.getBoundingClientRect();
      return r.right > bounds.left + 1 && r.left < bounds.right - 1;
    });
    visible.forEach((card, i) => {
      reveal(card.querySelector('.eventPrint'), 60 * i);
      sharp(card.querySelector('h3'), 120 + 60 * i);
      sharp(card.querySelector('p'), 200 + 60 * i);
    });
  });
  track.addEventListener('scroll', () => clear(track), { passive: true });
  watch(one('#events .link'), () => sharp(one('#events .link')));
  watch(one('#program-title'), () => words(one('#program-title')));
  document.querySelectorAll('.program-row').forEach((row, i) => {
    const button = row.querySelector('button');
    watch(button, () => {
      sharp(button, i * 60);
      if (row.classList.contains('active')) sharp(row.querySelector('.program-body>div'), 140);
    });
  });
  const art = one('.program-art');
  watch(art, () => reveal(art));
  art.addEventListener('programchange', (e) => {
    if (!seen.has(art) || quiet.matches) return;
    zoom(e.detail, 0);
    sharp(one('.program-row.active .link'), 30, 4);
  });
  watch(one('#team-title'), () => words(one('#team-title')));
  watch(one('.team-intro p'), () => words(one('.team-intro p'), 80, 30));
  document.querySelectorAll('.team-track li').forEach((card, i) => {
    watch(card, (entry) => {
      if (performance.now() < fastUntil || entry.boundingClientRect.top < 0) return;
      // Cards arriving sideways already have a natural wipe at the viewport edge.
      if (entry.intersectionRatio < 0.1 && entry.boundingClientRect.left > innerWidth * 0.85) return;
      const delay = Math.min(i, 4) * 60;
      reveal(card.firstElementChild, delay);
      sharp(card.querySelector('h3'), delay + 120);
      sharp(card.querySelector('span'), delay + 180);
    });
  });
  const beacon = one('.beacon');
  watch(beacon, () => {
    beacon.classList.add('tracing');
    play(
      one('.emblem'),
      [
        { opacity: 0.12, scale: '.92' },
        { opacity: 1, scale: '1' },
      ],
      1250,
      40,
      settle,
    );
  });
  document.querySelectorAll('.directory>div').forEach((column, i) => {
    const title = column.querySelector('h2');
    watch(title, () => words(title, 60 * i));
    column.querySelectorAll('a').forEach((link, j) => {
      watch(link, () => sharp(link, 60 * (i + j)));
    });
  });
  watch(one('.contact p'), () => words(one('.contact p'), 120));
  watch(one('.signature'), () => {
    words(one('.signature'), 60);
    words(one('.signature em'), 180);
  });
  document.querySelectorAll('.base a').forEach((link, i) => watch(link, () => sharp(link, 120 + i * 60)));
  watch(one('.monument'), () =>
    play(
      one('.monument'),
      [
        { opacity: 0, translate: '0 16%', clipPath: 'inset(100% 0 0)' },
        { opacity: 0.12, translate: '0 0', clipPath: 'inset(0% 0 0)' },
      ],
      1350,
      230,
      settle,
    ),
  );
  // Re-arm only after the entire footer leaves, without hiding it on reverse.
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting || entry.boundingClientRect.top < 0) return;
    clear(night);
    beacon.classList.remove('tracing');
    for (const node of jobs.keys()) if (night.contains(node) && seen.delete(node)) observer.observe(node);
  }).observe(night);
}
setupReveals();
