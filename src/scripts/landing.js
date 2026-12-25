const ART_W = 480, ART_H = 400;
// The logo as 34 panes of glass, traced from mark.png (342 x 306).
const MARK = { x: 314, y: 140, r: 19.0, mids: [[266, 153], [77, 90], [135, 127], [62, 126], [70, 229], [66, 272], [70, 185], [24, 218], [151, 203], [24, 174], [114, 225], [152, 159], [119, 264], [114, 181], [29, 142], [128, 42], [94, 49], [116, 61], [127, 15], [115, 87], [160, 52], [150, 29], [140, 90], [93, 74], [161, 78], [107, 29], [261, 232], [230, 178], [228, 43], [289, 190], [290, 121], [260, 75], [230, 143], [266, 157]], panes: ["M228.2 13.2L238 17L256 27.5L257.5 63.5L252.4 69.3L251.9 70L251.4 70.7L251 71.4L250.7 72.2L250.4 73L250.2 73.8L250 74.7L249.9 75.6L249.9 76.5L250 77.4L250.1 78.3L250.3 79.2L250.7 80.1L251.1 81L251.6 81.8L252.1 82.6L252.8 83.3L253.5 84L254.3 84.6L255.1 85.2L256 85.6L257 86L257.9 86.3L258.9 86.4L259.8 86.5L260.7 86.5L261.6 86.5L262.5 86.3L263.3 86.1L264.2 85.8L265 85.4L265.9 84.9L266.6 84.4L267.4 83.8L268 83.1L268.6 82.4L269.1 81.7L269.5 81L269.8 80.3L270.1 79.5L270.4 78.7L270.5 77.9L270.6 77L270.7 76.1L270.6 75.2L270.5 74.3L270.3 73.4L270 72.6L265.2 63.2L266.8 51L282.5 59.2L299.2 69.5L299 90.8L269.8 104L264 105.8L232 85.5L232.5 54.8L237.6 45.7L237.8 45L237.9 44.2L238 43.5L238.1 42.7L238 41.9L238 41.2L237.8 40.2L237.5 39.3L237.2 38.5L236.8 37.6L236.3 36.8L235.7 36L235.1 35.4L234.5 34.8L233.9 34.3L233.2 33.9L232.5 33.4L231.8 33.1L230.8 32.7L229.8 32.4L228.7 32.3L227.7 32.2L226.6 32.3L225.6 32.5L224.9 32.6L224.2 32.8L223.5 33.1L222.8 33.4L222.2 33.8L221.6 34.2L220.9 34.7L220.2 35.3L219.6 36L219.1 36.7L218.6 37.5L218.2 38.3L217.9 39L217.7 39.7L217.5 40.5L217.3 41.3L217.3 42L217.3 42.8L217.3 43.5L217.4 44.2L217.5 44.9L217.7 45.6L217.9 46.2L218.2 46.9L218.9 48.2L219.7 49.4L220.8 50.4L221.9 51.3L223.2 52L224.6 52.6L223 89.8L261 114.2L262 124.2L262.8 146L261.6 146.6L260.5 147.3L259.5 148.2L258.6 149.3L257.9 150.4L257.3 151.6L257.1 152.2L257 152.7L256.8 153.3L256.7 153.9L256.6 154.4L256.6 155L256.6 156L256.7 157.1L256.9 158.1L257.2 159L257.6 160L258.1 160.9L258.4 161.4L258.8 161.9L259.2 162.4L259.6 162.8L260.1 163.3L260.5 163.7L261 164L261.4 164.3L261.9 164.6L262.4 164.8L262.9 165.1L263.4 165.3L264.3 165.6L265.2 165.8L266.2 165.9L267.1 165.9L268 165.8L269 165.7L269.5 165.6L270 165.4L270.6 165.3L271.1 165L271.6 164.8L272.1 164.5L273 164L273.7 163.4L274.5 162.7L275.1 162L275.7 161.2L276.2 160.3L276.7 159.2L277.1 157.9L277.3 156.7L277.4 155.4L277.3 154.2L277.1 152.9L276.8 152.1L276.5 151.4L276.2 150.6L275.7 149.9L275.3 149.2L274.7 148.6L274.2 148L273.6 147.5L273 147L272.4 146.6L271.7 146.2L271 145.9L270.2 142L271 112.2L293 102.2L305.2 101.8L310.5 103L332 114.2L333 125L333 164.8L298.2 180L291 180.2L290 180L289 180L288 180L287 180.2L286 180.4L285.1 180.8L284.6 181L284 181.2L283.5 181.5L283 181.9L282.6 182.2L282.1 182.6L281.5 183.2L280.9 183.8L280.4 184.5L279.9 185.3L279.5 186.1L279.2 186.9L278.9 188L278.6 189.2L278.6 190.4L278.6 191.6L278.9 192.8L279.2 193.9L279.5 194.7L279.9 195.5L280.4 196.2L280.9 196.9L281.4 197.6L282 198.1L282.5 198.6L283.1 199L283.6 199.3L284.2 199.6L284.8 199.9L285.4 200.2L286.5 200.5L287.7 200.7L288.9 200.8L290.1 200.7L291.3 200.5L292.4 200.2L292.8 200.1L293.2 199.9L293.6 199.7L293.9 199.6L294.3 199.4L294.6 199.2L295.2 198.7L295.8 198.2L296.4 197.7L296.9 197.1L297.4 196.5L297.8 195.9L298.3 194.9L298.8 193.9L299.1 192.9L299.3 191.8L299.4 190.7L299.4 189.6L304.5 187L331.8 178.5L334 183.5L333.8 198L302.8 217.8L301.8 285L266.2 290.5L266.2 272L269 262.5L273.2 259L295 245.8L291 217L264.2 190.5L267.2 182L290.8 169L294.8 164.8L294.6 130.3L295.4 130L296.1 129.5L296.8 129L297.4 128.4L298 127.8L298.6 127.2L299.1 126.4L299.6 125.5L300 124.6L300.3 123.7L300.5 122.7L300.7 121.8L300.7 120.8L300.6 119.9L300.5 119L300.3 118.1L300 117.2L299.7 116.4L299.2 115.4L298.6 114.6L297.9 113.8L297.1 113.1L296.3 112.4L295.4 111.8L295 111.6L294.6 111.4L294.2 111.2L293.7 111.1L293.3 110.9L292.8 110.8L291.6 110.6L290.4 110.5L289.1 110.5L287.9 110.8L286.7 111.1L285.6 111.6L285 111.9L284.4 112.3L283.8 112.7L283.3 113.2L282.8 113.7L282.3 114.2L281.8 114.9L281.3 115.6L280.9 116.4L280.6 117.2L280.3 118L280.1 118.8L279.9 120L279.9 121.2L280 122.4L280.2 123.5L280.6 124.7L281.1 125.7L281.4 126.3L281.7 126.8L282.1 127.3L282.5 127.8L282.9 128.2L283.3 128.6L283.8 129L284.3 129.4L284.7 129.7L285.2 130L285.8 130.2L286.3 130.5L287 133.8L287 160.8L256.5 178L256 196.5L227 214.8L227.2 243.5L230 254L235.8 252.8L235.2 219.2L264 207.2L286 223.8L287 232L286.5 239.8L283.2 243L266.2 251.2L265.8 244.5L265.3 241.6L266.3 241.1L267.3 240.4L268.1 239.6L268.9 238.8L269.5 237.8L270.1 236.9L270.3 236.5L270.4 236.1L270.6 235.6L270.7 235.2L270.8 234.8L270.9 234.4L271.1 233.8L271.1 233.1L271.2 232.5L271.1 231.8L271.1 231.2L271 230.6L270.9 229.9L270.7 229.2L270.4 228.5L270.2 227.8L269.8 227.2L269.5 226.6L268.9 225.8L268.2 225L267.5 224.3L266.7 223.7L265.8 223.2L265 222.8L264 222.4L263.1 222.1L262.1 222L261.2 221.9L260.2 221.9L259.2 222L258.3 222.2L257.4 222.4L256.5 222.8L255.6 223.2L254.8 223.7L254.1 224.3L253.4 224.9L252.9 225.5L252.3 226.2L251.8 226.9L251.4 227.7L251.1 228.5L250.7 229.6L250.5 230.9L250.4 232.1L250.4 233.4L250.6 234.6L251 235.8L251.2 236.5L251.5 237.1L251.9 237.7L252.3 238.3L252.7 238.8L253.2 239.4L253.8 240L254.4 240.5L255.1 241L255.9 241.4L256.7 241.8L257.5 242.1L257.5 290.2L246.8 284L197.8 249.2L197.8 217.5L199.2 206.5L209.2 198L221 191L227.8 187.2L228.4 187.3L229.1 187.4L229.7 187.5L230.3 187.5L231 187.4L231.6 187.4L232.1 187.3L232.6 187.2L233.1 187.1L233.5 186.9L234 186.8L234.5 186.6L235.2 186.2L235.8 185.8L236.5 185.4L237.1 184.9L237.7 184.3L238.2 183.7L238.8 183L239.2 182.3L239.6 181.5L240 180.6L240.3 179.8L240.4 178.9L240.6 177.9L240.6 177L240.6 176L240.4 175L240.2 174L239.8 173.1L239.4 172.1L238.8 171.3L238.2 170.4L237.5 169.7L236.7 169L235.9 168.4L235.3 168L234.6 167.6L233.9 167.3L233.2 167.1L232.5 166.9L231.7 166.8L230.9 166.7L230.1 166.7L229.4 166.7L228.6 166.8L227.8 167L227.1 167.2L226.1 167.5L225.2 168L224.3 168.5L223.5 169.1L222.8 169.8L222.1 170.6L221.5 171.4L221 172.2L220.6 173.1L220.3 174L220 175L219.9 176L219.8 176.8L219.8 177.7L219.9 178.5L220.1 179.3L220.3 180.2L220.6 181L218.8 183L197.5 193.5L198 123L199.2 109.5L200.2 105L224.8 118L226.4 133.1L225.3 133.4L224.3 133.9L223.4 134.5L222.6 135.1L221.8 135.9L221.1 136.7L220.5 137.5L220 138.3L219.6 139.2L219.3 140.1L219.1 141L219 141.9L218.9 142.6L218.9 143.2L218.9 143.8L219 144.4L219.1 145L219.2 145.6L219.4 146.3L219.7 147L220 147.7L220.3 148.3L220.7 148.9L221.2 149.5L221.8 150.3L222.5 150.9L223.3 151.5L224.1 152L225 152.5L225.9 152.8L226.9 153.2L228.1 153.4L229.2 153.4L230.3 153.4L231.4 153.2L232.5 152.9L233.1 152.7L233.7 152.5L234.2 152.2L234.8 151.9L235.3 151.5L235.8 151.1L236.5 150.5L237.2 149.8L237.8 149L238.3 148.2L238.7 147.4L239.1 146.5L239.4 145.5L239.6 144.5L239.7 143.4L239.7 142.4L239.6 141.4L239.4 140.4L234.2 130.5L233 113.2L198 94L198 32.2Z", "M80 56L80.8 83L117.5 103.2L123.8 110.8L118 114.8L98.2 125.8L93.2 123.8L30.2 82.2L40.2 76Z", "M169.8 88.5L170 100.8L169.2 126L132.8 148L100.8 165.5L100 140L101 128.5Z", "M28 87.2L44.2 96.2L96 128.2L94.5 165.5L86.5 161L27.2 124.5L27 91.8Z", "M47.8 202L93.5 211.5L92.8 255.8L47 244.8L47 206.5Z", "M41.2 248L93 263.5L92 296.8L40.2 284.8L40 254Z", "M48.2 162L94 171.2L93.8 208L47.2 198.8L47 168.8Z", "M4.5 191L43.5 201.8L43.2 244.5L4.5 233.8Z", "M169.2 171.8L169.5 189L169 205.8L167.8 212.5L132.2 235.5L132 216L133.2 192.2Z", "M3.8 150L34 157L43.2 160L44 179L43.2 198.2L3 187.8L3 154.5Z", "M129.8 194.8L128.8 238.5L99 255.5L98 242.8L98 212.8Z", "M170 130.2L169.8 165.8L134.2 187.5L133 181L133 152.2Z", "M137.8 237.5L138 248.2L138 263.5L137 268.8L104.8 290L100.2 291.2L101.2 260Z", "M130 157.2L129.5 190.2L100 207.5L99 197.2L99 172.5Z", "M30.2 130L39.8 135L49 142.2L44.5 154.8L23 150L11.2 142Z", "M129.2 31L137.2 35L147.8 42L128.8 52.8L123.8 50.8L108.2 41.2Z", "M84.2 32L98 39L102.5 42.2L103 56.2L102.2 65.5L84.5 54.8Z", "M124.5 55.2L126 71.2L125.5 77L120.8 76L106.2 67L106 51.5L106.2 46.8Z", "M131 6L142.5 17L127.2 26.8L121.5 24L111.8 13Z", "M107.2 71L114.8 75.2L124.8 82.2L124.5 103L106.2 93.5Z", "M170 36.2L170 58.2L151.8 67.5L151 46.5Z", "M150 18L154.2 20.2L167.2 29.8L151 39.8L133 27.2Z", "M149 74.8L148.2 95.8L131 105.5L130 98.8L130.2 84Z", "M84.2 58L93 63L102 69.8L103 74.8L102.5 91L84.8 80L83.8 65.2Z", "M170 65.5L169.8 82.8L151.2 90.2L151.8 72.5Z", "M106 18.8L123.8 29L106.5 38.8L98 34.8L89.8 28Z", "M253.1 232.3a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M222.5 177.1a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M220.0 42.6a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M281.3 190.4a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M282.6 120.9a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M252.6 76.1a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M221.6 143.0a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z", "M259.3 155.5a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0-15.4 0Z"] };
const SOFT = [0, 0.008, 0.02, 0.042]; // blur strengths, as a share of the letter size
const FAMILY = "'Inter Tight', Inter, sans-serif";
class Landing {
  pin = matchMedia('(min-height:530px) and (max-height:1699px) and (prefers-reduced-motion:no-preference)');
  quiet = matchMedia('(prefers-reduced-motion: reduce)');
  // The journey, in screens scrolled since it locked: a-b letters rise, b-c read, c-d fly through.
  words = [
    { t: 'Learn', stem: 0, y: 0.36, a: -0.6, b: 0, c: 0.45, d: 1.15 },
    { t: 'Compete', says: true, stem: 3, y: 0.16, a: 1.1, b: 1.65, c: 2.1, d: 2.8 },
    { t: 'Discover', stem: 0, y: 0.36, a: 2.75, b: 3.2, c: 3.6, d: 4.3 },
    { logo: true, a: 4.25, m: 5.5, c: 5.42, d: 6.43 }, // the logo turns with your scroll until it faces you, then draws you in from c
  ];
  people0 = 6.88; people1 = 9.48; end = 10.33; skip = -2.97; face = 5.42;
  // Compete stops at `hold` for `talk` screens while it turns into a few words about the competitions. Past `cue` you are inside the logo, and it carries you on to the team.
  hold1 = 2.05; talk = 3.4; cue = 8.9;
  // Where each entry in the list begins, in screens scrolled.
  cues = [-0.35, 1.1, 6.15, 7.4];
  told = ['At HedgeHunt, you follow a trail of puzzles', 'across campus. At EmberHacks, you have', 'eight hours to build something that works.'];
  toldTall = ['At HedgeHunt, your', 'team follows a trail of', 'puzzles across campus.', 'At EmberHacks, you', 'have eight hours to build', 'something that works.'];

  start() {
    this.g = this.cards.map(() => 0); this.k = this.cards.map(() => 0); this.painted = this.cards.map(() => -1);
    this.u = null; this.auto = 0; this.hold = null; this.hover = null; this.lastLight = -100;
    this.metrics = null;
    if (document.fonts && document.fonts.load) document.fonts.load('500 200px "Inter Tight"').then(() => { this.metrics = null; this.kick(); }).catch(() => {});
    this.imgs = [this.art0, this.art1, this.art2];
    this.imgs.forEach((im) => { if (!im.complete) im.addEventListener('load', () => { this.arts = null; this.kick(); }); });
    this.t0 = this.last = performance.now();
    this.off = [];
    const on = (t, e, f, o) => { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)); };
    on(this.quiet, 'change', () => this.kick()); on(this.pin, 'change', () => this.kick()); on(window, 'resize', () => this.kick());
    this.smoothWheel(on);
    this.lean(on);
    this.links(on); this.drops(on);
    this.reveals();
    this.loop(this.t0);
    this.warm();
  }
  kick() { this.loop(performance.now()); }
  loop(now) {
    cancelAnimationFrame(this.raf);
    if (!this.cvEl || !this.lightEl || !this.trackEl) return;
    const still = this.quiet.matches, dt = Math.min(64, Math.max(0, now - this.last)); this.last = now;
    const near = (el) => { const b = el.getBoundingClientRect(); return b.bottom > -80 && b.top < innerHeight + 80; };
    if (still || (near(this.lightEl) && now - this.lastLight > 30)) { this.lastLight = now; this.drawLight(still ? 0 : (now - this.t0) / 1000); }
    this.journey(now, dt, still, near(this.trackEl));
    this.glow(); if (!still) this.sway(now, dt);
    if (!still && near(this.railEl)) { const b = this.railEl.getBoundingClientRect(); this.railEl.style.setProperty('--sy', this.pin.matches ? Math.max(-1, Math.min(1, ((b.top + b.height / 2) / innerHeight) * 2 - 1)).toFixed(3) : 0); }
    if (!still) this.raf = requestAnimationFrame((n) => this.loop(n));
  }

  /* ---------- the journey ---------- */
  // How fast the last step plays at each point: quick through the logo, then a soft landing.
  speed(u) {
    const k = [[5.45, 1.45], [6, 1.7], [6.45, 1.2], [6.9, 0.8]];
    if (u <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (u < k[i][0]) { const t = (u - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * t * t * (3 - 2 * t); }
    return k[k.length - 1][1];
  }
  journey(now, dt, still, seen) {
    const pinned = this.pin.matches, clamp = (v) => Math.min(1, Math.max(0, v)), sm = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
    let u, white = 0;
    if (pinned) {
      const b = this.trackEl.getBoundingClientRect(), vh = this.stageEl.offsetHeight;
      const raw = Math.max(-1, Math.min(this.end + 1 - this.skip, -b.top / vh)), was = this.scene || 0, jump = this.raw == null || Math.abs(raw - this.raw) > 2.5;
      // The words and the logo follow your scroll. Only the last step, through the logo to the team, plays on its own.
      if (this.raw == null || Math.abs(raw - this.raw) > 0.0004) { this.dir = this.raw == null || raw > this.raw ? 1 : -1; this.movedAt = now; }
      this.raw = raw;
      let act = was;
      if (!act && raw > this.cue) act = 1; else if (act && raw < this.cue - 0.2) act = 0;
      this.scene = act;
      const goal = act ? Math.max(this.people0, raw + this.skip) : raw < this.hold1 ? raw : Math.max(this.hold1, raw - this.talk);
      const sayGoal = clamp((raw - this.hold1) / this.talk);
      // Stop partway through the turn and it finishes by itself, so the logo is never left edge-on.
      if (!act && !this.glide && !this.touching && now - this.movedAt > 420 && goal > 4.28 && Math.abs(goal - this.face) > 0.03) {
        const to = this.dir < 0 && goal < 4.85 ? 3.45 : this.face; this.movedAt = now; this.glideTo(scrollY + (to - goal) * vh, 420);
      }
      if (act !== was) this.film = true;
      if (this.u == null || jump) { this.u = goal; this.vel = 0; this.film = false; this.say = sayGoal; }
      this.say += (sayGoal - this.say) * (1 - Math.exp(-dt / 130)); if (Math.abs(sayGoal - this.say) < 0.0005) this.say = sayGoal;
      if (this.film) {
        const v = this.u, left = goal - v;
        // Hurry a little only when someone has scrolled well ahead of what they are seeing.
        const ahead = left > 0 ? Math.max(0, raw + this.skip - this.people0 - 0.2) * 1.5 : Math.max(0, -left - 3.2) * 1.6;
        const pace = this.speed(v) * (left < 0 ? 1.3 : 1) * Math.min(4, 1 + ahead);
        const want = Math.max(-pace, Math.min(pace, left * 3.4)) / 1000;
        this.vel += (want - this.vel) * (1 - Math.exp(-dt / 170)); this.u += this.vel * dt;
        if (Math.abs(goal - this.u) < 0.004) this.film = false;
      } else {
        const w = 0.0125, x = this.u - goal, k = (this.vel + w * x) * dt, e = Math.exp(-w * dt);
        this.u = goal + (x + k) * e; this.vel = (this.vel - w * k) * e;
        if (Math.abs(goal - this.u) < 0.0003 && Math.abs(this.vel) < 0.00001) { this.u = goal; this.vel = 0; }
      }
      u = this.u;
      if (!seen && this.wasSeen === false) return;
      this.wasSeen = seen;
    } else {
      this.u = null;
      this.say = 0;
      if (this.hold != null) { u = this.words[this.hold].b + 0.2; if (this.hold === 1) this.say = 0.62; }
      else if (still) u = 0.2;
      else {
        this.auto = (this.auto + dt / 1000) % 21;
        // The same story when the page is not pinned, on a timer.
        const t = this.auto < 7.9 ? this.auto : this.auto < 14.9 ? 7.9 : this.auto - 7; this.say = clamp((this.auto - 7.9) / 7);
        const key = [[0, -0.6], [1.1, 0], [3.3, 0.45], [4.9, 1.15], [6.1, 1.65], [7.9, 2.1], [9.5, 2.8], [10.5, 3.2], [12.4, 3.6], [13.6, 3.67], [14, 3.69]];
        let j = 0; while (key[j + 1][0] < t) j++;
        u = key[j][1] + ((t - key[j][0]) / (key[j + 1][0] - key[j][0])) * (key[j + 1][1] - key[j][1]);
        white = clamp((t - 13.3) / 0.6);
      }
    }
    const gone = pinned && u >= this.words[3].d;
    this.cvEl.style.visibility = gone ? 'hidden' : 'visible';
    if (!gone) this.drawWords(u, now, still, white);

    // Captions and the list on the right.
    let cur = 0; this.words.forEach((w, i) => { if (i < 3 && u >= w.a) cur = i; });
    const L = 1, out = (pinned ? 1 - clamp((u - 3.9) / 0.35) : 1) * Math.max(1 - clamp((u - 0.5) / 0.14), clamp((u - 0.98) / 0.16)) * Math.max(1 - clamp((u - 2.15) / 0.14), clamp((u - 2.63) / 0.16)), come = clamp((u + 0.35) / 0.3);
    const mix = (a, b) => Math.round(a + (b - a) * L);
    this.uiEl.style.color = `rgb(${mix(23, 243)},${mix(22, 241)},${mix(47, 235)})`;
    this.uiEl.style.opacity = (out * come).toFixed(3); this.uiEl.style.visibility = out * come < 0.01 ? 'hidden' : 'visible';
    this.caps.forEach((el, i) => {
      const w = this.words[i], o = sm(Math.min(clamp((u - w.a - 0.18) / 0.34), 1 - clamp((u - w.c + 0.06) / 0.24))) * (1 - white);
      el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
      el.style.transform = `translateY(${((u < w.b ? 16 : -10) * (1 - o)).toFixed(1)}px)`; el.style.filter = o > 0.01 && o < 0.99 ? `blur(${((1 - o) * 9).toFixed(1)}px)` : 'none';
    });
    const quiet = 1 - sm(this.say / 0.1); [...this.caps[1].children].slice(0, 2).forEach((el) => { el.style.opacity = quiet.toFixed(3); });
    this.uiEl.style.setProperty('--bar', cur === 1 ? 'currentColor' : '#b0a6f4');
    this.tabs.forEach((el, i) => {
      const w = this.words[i], n = this.words[i + 1], on = i === cur;
      if (el.getAttribute('aria-pressed') !== String(on)) el.setAttribute('aria-pressed', on);
      el.style.opacity = on ? 1 : 0.78;
      el.style.setProperty('--fill', pinned ? clamp((this.raw - this.cues[i]) / (this.cues[i + 1] - this.cues[i])).toFixed(3) : 1);
    });

    // The team wall fills the screen behind the letters, then settles to make room for its title.
    const hid = pinned && u < 4.2 ? '0' : '1'; if (this.wallEl.style.opacity !== hid) this.wallEl.style.opacity = hid;
    if (pinned && u < 3.55) return;
    this.wallEl.style.setProperty('--tx', pinned ? sm((u - 6.18) / 0.3).toFixed(3) : 1);
    const settle = pinned ? sm((u - 6.18) / 0.6) : 1, n = this.cards.length;
    this.headEl.style.opacity = sm((settle - 0.35) / 0.65).toFixed(3);
    this.headEl.style.transform = `translateY(${((1 - settle) * 40).toFixed(1)}px)`;
    this.wallEl.style.marginTop = settle < 1 ? `${(-this.headEl.offsetHeight * (1 - settle)).toFixed(1)}px` : '0px';
    this.wallEl.style.transform = pinned && u < 6.78 ? `scale(${(1 + 0.16 * (1 - sm((u - 5.63) / 1.1))).toFixed(4)})` : 'none';
    if (this.hover != null && pinned && Math.abs(u - this.hoverU) > 0.06) this.hover = null;
    const at = pinned ? Math.max(0, Math.min(n - 1, ((u - this.people0) / (this.people1 - this.people0)) * n - 0.5)) : 2;
    const i0 = Math.min(n - 2, Math.floor(at)), mid = sm((at - i0 - 0.22) / 0.56), ready = pinned ? sm((u - 6.33) / 0.5) : 1;
    const wide = innerWidth <= 800 ? 5 : 2.4; let best = 0;
    for (let i = 0; i < n; i++) {
      let goal = i === i0 ? 1 - mid : i === i0 + 1 ? mid : 0;
      if (this.hover != null) goal = i === this.hover ? 1 : 0;
      goal *= ready;
      const v = still || this.g[i] == null ? goal : this.g[i] + (goal - this.g[i]) * (1 - Math.exp(-dt / 120));
      this.g[i] = Math.abs(goal - v) < 0.001 ? goal : v; if (this.g[i] > this.g[best]) best = i;
      const el = this.cards[i]; if (!el) continue;
      el.style.flexGrow = (1 + wide * this.g[i]).toFixed(4);
      el.style.setProperty('--on', this.g[i].toFixed(3));
      if (Math.abs(this.g[i] - this.painted[i]) > 0.004 || (this.g[i] === goal && this.painted[i] !== goal)) { this.painted[i] = this.g[i]; this.showPerson(i, this.g[i]); }
    }
    const wW = this.wallEl.clientWidth, wH = this.wallEl.clientHeight, tall = innerWidth <= 800, open = (1 + wide) / (n + wide);
    const high = Math.max(tall ? wH * open : wH, (tall ? wW : wW * open) / (ART_W / ART_H)), key = Math.round(high * 2);
    if (key !== this.artKey) { this.artKey = key; this.wallEl.style.setProperty('--ah', high.toFixed(1) + 'px'); this.wallEl.style.setProperty('--aw', (high * (ART_W / ART_H)).toFixed(1) + 'px'); }
    // Behind the logo nobody moves yet, so the nine panels are shown as one flat picture, which is far lighter.
    const flat = pinned && u < 6.17 && this.g[best] < 0.004;
    if (flat) {
      const c = this.stillEl, k2 = `${wW}x${wH}`;
      if (this.flatKey !== k2) {
        this.flatKey = k2; c.width = Math.round(wW * 0.9); c.height = Math.round(wH * 0.9);
        const f = c.getContext('2d', { alpha: false }), aw = high * (ART_W / ART_H); f.scale(c.width / wW, c.height / wH);
        for (let i = 0; i < n; i++) { const bw = tall ? wW : wW / n, bh = tall ? wH / n : wH, x = tall ? 0 : i * bw, y = tall ? i * bh : 0; f.save(); f.beginPath(); f.rect(x, y, bw + 0.5, bh + 0.5); f.clip(); f.drawImage(this.stagesOf(i, 0), x + (bw - aw) / 2, y + (bh - high) * 0.42, aw, high); f.restore(); }
      }
    }
    if (this.isFlat !== flat) { this.isFlat = flat; this.stillEl.style.display = flat ? 'block' : 'none'; this.cards.forEach((el) => { if (el) el.style.visibility = flat ? 'hidden' : 'visible'; }); }
    this.cards.forEach((el, i) => { const s = String(i === best); if (el && el.getAttribute('aria-pressed') !== s) el.setAttribute('aria-pressed', s); });
    // The wall melts into light, which then carries on down into the footer.
    const melt = pinned ? clamp((u - this.people1) / (this.end - this.people1)) : 0;
    this.meltEl.style.visibility = melt > 0 ? 'visible' : 'hidden';
    this.meltEl.style.transform = `translateY(${(-100 * sm(melt)).toFixed(2)}%)`;
  }
  // Each figure is drawn once at five stages of clarity, then blended, so scrolling stays light.
  stagesOf(i, j) {
    const all = (this.stages = this.stages || []), mine = (all[i] = all[i] || []);
    if (!mine[j]) { const c = document.createElement('canvas'); c.width = ART_W; c.height = ART_H; const keep = this.els[i]; this.els[i] = c; this.k[i] = j / 4; this.paintPerson(i); this.els[i] = keep; mine[j] = c; }
    return mine[j];
  }
  showPerson(i, k) {
    const el = this.els[i]; if (!el) return;
    const g = el.getContext('2d'), j = Math.min(3, Math.floor(k * 4)), f = k * 4 - j;
    g.globalAlpha = 1; g.drawImage(this.stagesOf(i, j), 0, 0);
    if (f > 0.004) { g.globalAlpha = f; g.drawImage(this.stagesOf(i, j + 1), 0, 0); g.globalAlpha = 1; }
  }
  // Do the heavy drawing a little at a time after load, before anyone scrolls to it.
  warm() {
    const jobs = [];
    for (let i = 0; i < this.cards.length; i++) for (let j = 0; j < 5; j++) jobs.push(() => this.stagesOf(i, j));
    for (let k = 0; k < 3; k++) jobs.unshift(() => { if (!this.metrics) this.measure(); this.softLetters(k); });
    if (this.pin.matches) [0.3, 0.8, 1.5, 1.9, 2.45, 3.35, 3.95, 4.7, 5.2, 5.6, 6].forEach((u) => jobs.unshift(() => { if (this.u != null && this.u < -0.7) this.drawWords(u, performance.now(), false, 0); }));
    jobs.unshift(...[...this.railEl.querySelectorAll('img')].map((im) => () => { if (im.decode) im.decode().catch(() => {}); }));
    const next = () => { const job = jobs.shift(); if (!job || !this.cvEl) return; job(); this.warmer = setTimeout(next, 24); };
    this.warmer = setTimeout(next, 500);
  }
  measure() {
    const px = 200, c = document.createElement('canvas'), W = (c.width = 1300), H = (c.height = 320), g = c.getContext('2d', { willReadFrequently: true });
    this.metrics = this.words.filter((w) => w.t).map((w) => {
      g.clearRect(0, 0, W, H); g.font = `500 ${px}px ${FAMILY}`; g.fillStyle = '#000';
      const xs = []; let x = 0;
      [...w.t].forEach((ch, i) => { x = g.measureText(w.t.slice(0, i)).width / px - i * 0.03; xs.push(x); });
      const width = g.measureText(w.t).width / px - (w.t.length - 1) * 0.03;
      g.fillText(w.t[w.stem], 40, 220);
      const row = g.getImageData(0, Math.round(220 - w.y * px), W, 1).data; let s = 0; while (s < W && row[s * 4 + 3] < 128) s++; let e = s; while (e < W && row[e * 4 + 3] >= 128) e++;
      if (e <= s) { s = 50; e = 70; }
      return { xs, width, x: xs[w.stem] + ((s + e) / 2 - 40) / px, thick: (e - s) / px };
    });
  }
  // Every letter blurred once, small, at a few strengths. Blending between them looks like a live blur and costs almost nothing.
  softLetters(k) {
    const all = (this.softGlyphs = this.softGlyphs && this.softFor === this.metrics ? this.softGlyphs : []); this.softFor = this.metrics;
    if (all[k]) return all[k];
    const em = 120, pad = 30, w = this.words[k];
    return (all[k] = [...w.t].map((ch) => {
      const W = Math.ceil(em * 0.95) + pad * 2, H = Math.ceil(em * 1.1) + pad * 2, c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
      c.width = W; c.height = H; g.font = `500 ${em}px ${FAMILY}`; g.fillText(ch, pad, pad + em * 0.82);
      const src = g.getImageData(0, 0, W, H);
      return SOFT.slice(1).map((r) => {
        let a = Float32Array.from({ length: W * H }, (_, i) => src.data[i * 4 + 3]);
        const n = Math.max(1, Math.round(r * em)), run = (len, count, step, jump) => { const b = new Float32Array(W * H); for (let j = 0; j < count; j++) { let sum = 0; for (let i = -n; i < len; i++) { if (i + n < len) sum += a[j * jump + (i + n) * step]; if (i - n - 1 >= 0) sum -= a[j * jump + (i - n - 1) * step]; if (i >= 0) b[j * jump + i * step] = sum / (2 * n + 1); } } a = b; };
        for (let pass = 0; pass < 3; pass++) { run(W, H, 1, W); run(H, W, W, 1); }
        const o = document.createElement('canvas'), t = o.getContext('2d'), d = t.createImageData(W, H); o.width = W; o.height = H;
        for (let i = 0; i < W * H; i++) d.data[i * 4 + 3] = a[i]; t.putImageData(d, 0, 0); return o;
      });
    }));
  }
  // Each word is filled with the colour you are about to enter: orange, then plum, then peach.
  tint() {
    const make = (im, paint) => {
      if (!im.complete || !im.naturalWidth) return null;
      const c = document.createElement('canvas'), g = c.getContext('2d'), fill = (op, col) => { g.globalCompositeOperation = op; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); };
      c.width = im.naturalWidth; c.height = im.naturalHeight; g.drawImage(im, 0, 0); paint(fill); return c;
    };
    // Keep only light and dark from the picture, then run it from one colour to another.
    const map = (dark, light, flat) => (fill) => { fill('saturation', '#808080'); if (flat) { const n = Math.round(255 * flat).toString(16).padStart(2, '0'); fill('source-over', '#808080' + n); } fill('multiply', light); fill('lighten', dark); fill('screen', dark + '66'); };
    const tint = (lo, hi, flat) => (fill) => { const v = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16)), a = v(lo), b = v(hi); fill('saturation', '#808080'); fill('source-over', '#808080' + Math.round(255 * flat).toString(16).padStart(2, '0')); fill('multiply', `rgb(${b.map((x, n) => x - a[n])})`); fill('lighter', lo); };
    this.arts = [tint('#110d30', '#4a3798', 0.12), tint('#070a2c', '#2850c8', 0.1), tint('#b4c6dd', '#fcfaf5', 0.12)].map((p, i) => make(this.imgs[i], p));
    // The words glow on their own until you fly into them.
    this.lifted = [tint('#8a78e6', '#ece6ff', 0.12), tint('#7cc4e4', '#f2fbff', 0.2), tint('#b4c6dd', '#fcfaf5', 0.12)].map((p, i) => make(this.imgs[i], p));
  }
  // One artwork, drifting slowly. rib 1 = seen through fluted glass, 0 = clear.
  art(g, i, W, H, time, near, rib, set, alpha) {
    const a = (set || this.arts)[i], see = alpha == null ? 1 : alpha;
    if (see <= 0) return; if (!a) { g.fillStyle = ['#2c2166', '#142a7c', '#dfe6ee'][i]; g.fillRect(0, 0, W, H); return; }
    const k = Math.max(W / a.width, H / a.height) * near, w = a.width * k, h = a.height * k;
    const ox = (W - w) / 2 + Math.sin(time * 0.13 + i) * (w - W) * 0.4, oy = (H - h) / 2 + Math.cos(time * 0.17 + i * 2) * (h - H) * 0.4;
    g.globalAlpha = see;
    if (rib < 0.01) { g.drawImage(a, ox, oy, w, h); g.globalAlpha = 1; return; }
    const n = Math.round(W / Math.max(15, W / 46)), rw = W / n, m = 1 + rib * 3.4, out = g, sc = 0.8;
    const sheet = (this.sheet = this.sheet || document.createElement('canvas')), sw0 = Math.round(W * sc), sh0 = Math.round(H * sc);
    if (sheet.width !== sw0 || sheet.height !== sh0) { sheet.width = sw0; sheet.height = sh0; }
    g = sheet.getContext('2d', { alpha: false }); g.setTransform(sw0 / W, 0, 0, sh0 / H, 0, 0); g.globalAlpha = 1;
    for (let j = 0; j < n; j++) {
      const cx = (j + 0.5) * rw, sw = (rw * m) / k; let sx = (cx - ox) / k - sw / 2; sx = Math.max(0, Math.min(a.width - sw, sx));
      g.drawImage(a, sx, -oy / k, sw, H / k, j * rw, 0, rw + 0.6, H);
    }
    if (!this.flute) { const c = document.createElement('canvas'); c.width = 64; c.height = 1; const f = c.getContext('2d'), l = f.createLinearGradient(0, 0, 64, 0); l.addColorStop(0, '#f3f1eb66'); l.addColorStop(0.18, '#f3f1eb14'); l.addColorStop(0.6, '#00000000'); l.addColorStop(1, '#00000059'); f.fillStyle = l; f.fillRect(0, 0, 64, 1); this.flute = c; }
    g.globalAlpha = rib; for (let j = 0; j < n; j++) g.drawImage(this.flute, 0, 0, 64, 1, j * rw, 0, rw, H);
    out.globalAlpha = see; out.drawImage(sheet, 0, 0, W, H); out.globalAlpha = 1;
  }
  // The society's logo as a solid object. Its blocks close together while it makes one slow turn to face you, then you pass through it.
  solid() {
    const area = (p) => p.reduce((t, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return t + x * b - a * y; }, 0) / 2;
    return MARK.panes.map((d, i) => {
      const n = d.match(/-?[\d.]+/g).map(Number); let p = [];
      if (d.includes('a')) { const r = n[2]; for (let k = 0; k < 28; k++) p.push([n[0] + r + r * Math.cos((k / 28) * 6.2832), n[1] + r * Math.sin((k / 28) * 6.2832)]); }
      else {
        for (let k = 0; k < n.length; k += 2) p.push([n[k], n[k + 1]]);
        // Drop points that sit on an almost straight run, to keep each frame light.
        const thin = (a, b, keep) => { let far = 0, at = 0; const [x, y] = p[a], dx = p[b][0] - x, dy = p[b][1] - y, l = Math.hypot(dx, dy) || 1; for (let k = a + 1; k < b; k++) { const h = Math.hypot(p[b][0] - x, p[b][1] - y) < 1 ? Math.hypot(p[k][0] - x, p[k][1] - y) : Math.abs(dx * (p[k][1] - y) - dy * (p[k][0] - x)) / l; if (h > far) { far = h; at = k; } } if (far > 0.22) { thin(a, at, keep); keep.push(at); thin(at, b, keep); } };
        if (p.length > 40) { const keep = [0]; thin(0, p.length - 1, keep); p = keep.map((k) => p[k]); }
      }
      // The top ring grazes the slanted outer edge in the tracing; keep it just inside.
      if (!i) p = p.map(([x, y]) => (y > 25 && y < 62 ? [Math.max(x, 200.2 + (105 - y) * 0.3043 + 1.6), y] : [x, y]));
      if (area(p) < 0) p.reverse();
      const f = (v) => { const q = Math.sin((i + 1) * v) * 43758.5; return q - Math.floor(q); };
      return { p, mid: MARK.mids[i], rnd: [f(12.9), f(7.7), f(4.1)] };
    });
  }
  // The same object drawn by the graphics chip. Its faces are left clear, so the team shows through them.
  startGL() {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return null;
    const build = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }); gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null; };
    const back = build('attribute vec2 a;uniform vec4 r;varying vec2 t;void main(){t=r.xy+a*r.zw;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}', 'precision mediump float;varying vec2 t;uniform sampler2D m;void main(){gl_FragColor=vec4(texture2D(m,t).rgb,1.);}');
    const body = build(`precision highp float;
      attribute vec3 pos;attribute vec2 mid;attribute vec3 rnd;attribute vec3 nor;
      uniform vec4 turn;uniform vec4 place;uniform vec2 view;uniform float prog;varying vec2 at;varying float lit;varying float face;
      float ease(float v){v=clamp(v,0.,1.);return v*v*(3.-2.*v);}
      void main(){
        float t=clamp(prog*1.75-.22*rnd.x,0.,1.),away=pow(1.-t,3.),grow=ease(t*2.6);
        vec3 q=vec3(mid+(pos.xy-mid)*grow+mid*.8*away,(rnd.y-.5)*150.*away+pos.z*50.*grow);
        float X=q.x*turn.x+q.z*turn.y,Z=q.z*turn.x-q.x*turn.y,Y=q.y*turn.z-Z*turn.w,Q=Z*turn.z+q.y*turn.w+25.;
        float vx=nor.x*turn.x,vz=-nor.x*turn.y,vy=nor.y*turn.z-vz*turn.w,wz=vz*turn.z+nor.y*turn.w;
        lit=clamp(.4-.36*vx-.5*vy-.32*wz,0.,1.);face=nor.z;
        vec2 s=place.xy+vec2(X,Y)*place.z;at=s;float w=(1000.+Q)/1000.;
        gl_Position=vec4(s.x*2./view.x,-s.y*2./view.y,(Q/700.-nor.z*.0004*step(1.5,nor.z))*w,w);
      }`, `precision highp float;
      varying vec2 at;varying float lit;varying float face;uniform vec4 glow;
      void main(){
        if(face>1.5){float e=.62*glow.w;gl_FragColor=vec4(vec3(.953,.945,.922)*e,e);return;}
        if(face>.5){float v=(dot(at,vec2(.62,.78))-glow.x)/glow.y,a=max(0.,1.-abs(v))*.34*glow.w;gl_FragColor=vec4(vec3(.9,.95,1.)*a,a);return;}
        vec3 c=lit<.5?mix(vec3(.05,.08,.27),vec3(.15,.31,.8),lit*2.):mix(vec3(.15,.31,.8),vec3(.45,.7,.96),lit*2.-1.);
        gl_FragColor=vec4(c,1.);
      }`);
    if (!back || !body) return null;
    if (!this.blocks) this.blocks = this.solid();
    const tri = [], line = [], put = (to, b, x, y, z, nx, ny, kind) => to.push(x - 171, y - 153, z, b.mid[0] - 171, b.mid[1] - 153, ...b.rnd, nx, ny, kind);
    for (const b of this.blocks) {
      const p = b.p, n = p.length, left = p.map((_, i) => i), cross = (a, c, d) => (c[0] - a[0]) * (d[1] - a[1]) - (c[1] - a[1]) * (d[0] - a[0]);
      p.forEach((a, i) => {
        const c = p[(i + 1) % n], ex = c[0] - a[0], ey = c[1] - a[1], l = Math.hypot(ex, ey) || 1, nx = ey / l, ny = -ex / l;
        [[a, -0.5], [c, -0.5], [c, 0.5], [a, -0.5], [c, 0.5], [a, 0.5]].forEach(([v, z]) => put(tri, b, v[0], v[1], z, nx, ny, 0));
        [-0.5, 0.5].forEach((z) => { put(line, b, a[0], a[1], z, 0, 0, 2); put(line, b, c[0], c[1], z, 0, 0, 2); });
      });
      // Cut the outline into triangles, one corner at a time.
      let guard = 0;
      while (left.length > 2 && guard++ < 4000) {
        let cut = -1;
        for (let i = 0; i < left.length && cut < 0; i++) {
          const m = left.length, a = p[left[(i + m - 1) % m]], c = p[left[i]], d = p[left[(i + 1) % m]];
          if (cross(a, c, d) <= 0) continue;
          if (!left.some((k) => { const v = p[k]; return v !== a && v !== c && v !== d && cross(a, c, v) >= 0 && cross(c, d, v) >= 0 && cross(d, a, v) >= 0; })) cut = i;
        }
        if (cut < 0) cut = left.findIndex((_, i) => cross(p[left[(i + left.length - 1) % left.length]], p[left[i]], p[left[(i + 1) % left.length]]) > -1e-6);
        if (cut < 0) cut = 0;
        const m = left.length;
        [-0.5, 0.5].forEach((z) => [left[(cut + m - 1) % m], left[cut], left[(cut + 1) % m]].forEach((k) => put(tri, b, p[k][0], p[k][1], z, 0, 0, 1)));
        left.splice(cut, 1);
      }
    }
    const store = (d) => { const o = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, o); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return o; };
    const all = store([...tri, ...line]), quad = store([0, 0, 1, 0, 0, 1, 1, 1]), tex = gl.createTexture(), u = (p, k) => gl.getUniformLocation(p, k);
    return { cv, gl, back, body, all, quad, tex, tris: tri.length / 11, lines: line.length / 11, r: u(back, 'r'), turn: u(body, 'turn'), place: u(body, 'place'), view: u(body, 'view'), prog: u(body, 'prog'), glow: u(body, 'glow') };
  }
  logoGL(g, W, H, pw, ph, p, q, time) {
    if (this.G === undefined) this.G = this.startGL();
    const G = this.G, a = this.arts[2]; if (!G || !a || G.gl.isContextLost()) return false;
    const { gl, cv } = G, o = this.pose(W, H, p, q, time), see = 1 - Math.min(1, q * 2.2);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    if (G.art !== a) { G.art = a; gl.bindTexture(gl.TEXTURE_2D, G.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, a); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v)); }
    gl.viewport(0, 0, pw, ph); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // The same drifting picture that art() paints.
    const k = Math.max(W / a.width, H / a.height) * 1.12, w = a.width * k, h = a.height * k, ox = (W - w) / 2 + Math.sin(time * 0.13 + 2) * (w - W) * 0.4, oy = (H - h) / 2 + Math.cos(time * 0.17 + 4) * (h - H) * 0.4;
    gl.useProgram(G.back); gl.bindTexture(gl.TEXTURE_2D, G.tex); gl.uniform4f(G.r, -ox / w, -oy / h, W / w, H / h);
    for (let i = 1; i < 4; i++) gl.disableVertexAttribArray(i);
    const slot = (prog, name) => gl.getAttribLocation(prog, name), a0 = slot(G.back, 'a');
    gl.bindBuffer(gl.ARRAY_BUFFER, G.quad); gl.enableVertexAttribArray(a0); gl.vertexAttribPointer(a0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (p > 0) {
      gl.useProgram(G.body); gl.bindBuffer(gl.ARRAY_BUFFER, G.all);
      [['pos', 3, 0], ['mid', 2, 3], ['rnd', 3, 5], ['nor', 3, 8]].forEach(([n, c, at]) => { const l = slot(G.body, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 44, at * 4); });
      const R = 200 * o.size;
      gl.uniform4f(G.turn, Math.cos(o.ry), Math.sin(o.ry), Math.cos(o.rx), Math.sin(o.rx)); gl.uniform4f(G.place, o.px - W / 2, o.py - H / 2, o.size, 0);
      gl.uniform2f(G.view, W, H); gl.uniform1f(G.prog, p); gl.uniform4f(G.glow, (o.px - W / 2) * 0.62 + (o.py - H / 2) * 0.78 + Math.sin(o.ry + 0.5) * R * 1.3, R * 0.42, 0, see);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.drawArrays(gl.TRIANGLES, 0, G.tris);
      if (see > 0) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.LINES, G.tris, G.lines); }
    }
    g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0, W, H); g.globalCompositeOperation = 'source-over';
    return true;
  }
  // Where the logo is, how large, and which way it faces.
  pose(W, H, p, q, time) {
    const cl = (v) => Math.min(1, Math.max(0, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
    const s = Math.min((0.62 * H) / 306, (0.7 * W) / 342), full = (1.35 * Math.hypot(W, H)) / 2 / (MARK.r * s), zoom = Math.exp(Math.log(full) * Math.pow(q, 1.7));
    const e = sm(q), near = 1 - Math.pow(1 - cl(p), 2.6), live = sm((p - 0.7) / 0.3) * (1 - sm(q * 5));
    // One turn, slowing all the way; afterwards it only breathes.
    const ry = -5.2 * (1 - near) + 0.15 * Math.sin(time * 0.75) * live, rx = 0.42 * (1 - near) + 0.06 * Math.sin(time * 0.55 + 1) * live;
    const big = s * (0.34 + 0.66 * near), size = big * zoom, fx = W / 2 + (MARK.x - 171) * big, fy = H / 2 + (MARK.y - 153) * big;
    // The point you fly towards drifts to the middle of the screen.
    const px = q > 0 ? fx + (W / 2 - fx) * e - (MARK.x - 171) * size : W / 2, py = q > 0 ? fy + (H / 2 - fy) * e - (MARK.y - 153) * size : H / 2;
    return { s, ry, rx, size, px, py, done: zoom >= full / 1.2 };
  }
  // Backup for browsers without a graphics chip to call on.
  logo(g, W, H, p, q, time) {
    if (!this.blocks) this.blocks = this.solid();
    const cl = (v) => Math.min(1, Math.max(0, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
    const { s, ry, rx, size, px, py } = this.pose(W, H, p, q, time), cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), D = 1000, T = 50;
    const place = (x, y, z) => {
      const X = x * cy + z * sy, Z = z * cy - x * sy, Y = y * cx - Z * sx, Q = Z * cx + y * sx + T / 2, k = D / (D + Q);
      return [W / 2 + (px - W / 2 + X * size) * k, H / 2 + (py - H / 2 + Y * size) * k, Q];
    };
    const parts = this.blocks.map((b) => {
      const [a, c, d] = b.rnd, t = cl(p * 1.75 - 0.22 * a), k = 1 - Math.pow(1 - t, 3), away = 1 - k, mx = b.mid[0] - 171, my = b.mid[1] - 153;
      const dx = mx * 0.8 * away, dy = my * 0.8 * away, dz = (c - 0.5) * 150 * away;
      return { b, dx, dy, dz, alpha: 1, grow: sm(t * 2.6), depth: place(mx + dx, my + dy, dz)[2] };
    }).filter((o) => o.grow > 0.01).sort((a, b) => b.depth - a.depth);
    g.lineJoin = 'round';
    // Walls first, all of them, then the faces: the faces are windows onto what comes next.
    const cap = (pts) => { pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
    const hold = p >= 1;
    const walls = (o) => {
      const { p: pts } = o.b, n = pts.length, F = [], B = [], mx = o.b.mid[0] - 171, my = o.b.mid[1] - 153;
      for (const [x, y] of pts) { const X = mx + (x - 171 - mx) * o.grow + o.dx, Y = my + (y - 153 - my) * o.grow + o.dy; F.push(place(X, Y, o.dz - (T / 2) * o.grow)); B.push(place(X, Y, o.dz + (T / 2) * o.grow)); }
      o.F = F; o.B = B; const list = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, a = F[i], b = F[j], c = B[j], d = B[i];
        if (((c[0] - a[0]) * (d[1] - b[1]) - (c[1] - a[1]) * (d[0] - b[0])) >= 0) continue;
        if (Math.max(a[0], b[0], c[0], d[0]) < 0 || Math.min(a[0], b[0], c[0], d[0]) > W || Math.max(a[1], b[1], c[1], d[1]) < 0 || Math.min(a[1], b[1], c[1], d[1]) > H) continue;
        const ex = pts[j][0] - pts[i][0], ey = pts[j][1] - pts[i][1], l = Math.hypot(ex, ey) || 1, nx = ey / l, ny = -ex / l;
        // Light from the upper left, in front.
        const vx = nx * cy, vz = -nx * sy, vy = ny * cx - vz * sx, wz = vz * cx + ny * sx, lit = cl(0.4 - 0.36 * vx - 0.5 * vy - 0.32 * wz);
        list.push([a[2] + b[2] + c[2] + d[2], a, b, c, d, lit]);
      }
      // Only the big circuit half can hide its own walls; the small blocks can go shade by shade.
      if (n > 40) list.sort((a, b) => b[0] - a[0]); else list.sort((a, b) => a[5] - b[5]);
      // Neighbouring walls of the same shade go down in one stroke of the brush.
      const flush = (lit) => { const m = (v, w, h) => Math.round(lit < 0.5 ? v + (w - v) * lit * 2 : w + (h - w) * (lit * 2 - 1)); g.fillStyle = `rgb(${m(13, 38, 115)},${m(20, 79, 179)},${m(69, 204, 245)})`; g.fill(); };
      let shade = -1;
      for (const [, a, b, c, d, l] of list) {
        const lit = Math.round(l * 11) / 11; if (lit !== shade) { if (shade >= 0) flush(shade); g.beginPath(); shade = lit; }
        // A hair wider than it is, so no seam shows between two of them.
        const h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = ((b[0] - a[0]) / h) * 0.45, uy = ((b[1] - a[1]) / h) * 0.45;
        g.moveTo(a[0] - ux, a[1] - uy); g.lineTo(b[0] + ux, b[1] + uy); g.lineTo(c[0] + ux, c[1] + uy); g.lineTo(d[0] - ux, d[1] - uy); g.closePath();
      }
      if (shade >= 0) flush(shade);
    };
    const turned = cy * cx < 0;
    const face = (list) => {
      g.beginPath(); for (const o of list) cap(turned ? o.B : o.F);
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(); g.globalCompositeOperation = 'source-over';
      // A band of light slides over the glass as it turns, and the edge catches it.
      const see = 1 - sm(q * 2.2); if (see <= 0.01) return;
      g.globalAlpha = see; g.fillStyle = this.sheen; g.fill();
      g.strokeStyle = 'rgba(243,241,235,.62)'; g.lineWidth = Math.max(0.8, 1.1 * s * 0.6); g.stroke();
    };
    const R = 200 * size, slide = Math.sin(ry * 1.0 + 0.5) * R * 1.5;
    this.sheen = g.createLinearGradient(px - R + slide, py - R, px + R * 0.6 + slide, py + R);
    [[0, 0], [0.34, 0], [0.5, 0.34], [0.66, 0], [1, 0]].forEach(([a, b]) => this.sheen.addColorStop(a, `rgba(230,242,255,${b})`));
    for (const o of parts) { walls(o); if (!hold) face([o]); }
    if (hold) face(parts);
    g.globalAlpha = 1;
  }
  // Where the small text sits, and the stem of the H in EmberHacks that you leave through.
  toldFor(W, H) {
    if (this.toldAt && this.toldAt.W === W && this.toldAt.H === H && this.toldAt.m === this.metrics) return this.toldAt;
    const tall = H > W, lines = tall ? this.toldTall : this.told, c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    c.font = `500 100px ${FAMILY}`; if ('letterSpacing' in c) c.letterSpacing = '-3px';
    const wide = Math.max(...lines.map((l) => c.measureText(l).width)) / 100, fs = Math.min((tall ? 0.84 : 0.44) * W / wide, H * (tall ? 0.038 : 0.055)), lead = fs * 1.14;
    const mid = H * (tall ? 0.44 : 0.46), top = mid - ((lines.length - 1) * lead) / 2 + 0.36 * fs, words = [], out = { W, H, m: this.metrics, fs, mid, w: wide * fs, h: lines.length * lead, words };
    lines.forEach((l, n) => {
      const y = top + n * lead, x0 = (W - (c.measureText(l).width / 100) * fs) / 2; let before = '';
      l.split(' ').forEach((t) => { words.push({ t, x: x0 + (c.measureText(before).width / 100) * fs, y, w: (c.measureText(t).width / 100) * fs }); before += t + ' '; });
    });
    const at = words.find((w) => w.t.startsWith('EmberH')), a = (c.measureText('Ember').width / 100) * fs;
    c.canvas.width = 120; c.canvas.height = 120; c.font = `500 100px ${FAMILY}`; c.fillText('H', 10, 100);
    const row = c.getImageData(0, 85, 120, 1).data; let l = 0; while (l < 119 && row[l * 4 + 3] < 128) l++; let r = l; while (r < 119 && row[r * 4 + 3] >= 128) r++;
    out.x = at.x + a + (((l + r) / 2 - 10) / 100) * fs; out.y = at.y - 0.36 * fs; out.thick = (Math.max(4, r - l) / 100) * fs;
    return (this.toldAt = out);
  }
  // The small text: its words turn over into place, then darken one by one as you scroll.
  tell(c, T, say, W, H, zoom, e) {
    const clamp = (v) => Math.min(1, Math.max(0, v)), sm = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, n = T.words.length;
    c.save();
    if (zoom > 1) { c.translate(T.x + (W / 2 - T.x) * e, T.y + (H / 2 - T.y) * e); c.scale(zoom, zoom); c.translate(-T.x, -T.y); }
    c.font = `500 ${T.fs}px ${FAMILY}`; if ('letterSpacing' in c) c.letterSpacing = `${-0.03 * T.fs}px`; c.textBaseline = 'alphabetic'; c.fillStyle = '#000';
    T.words.forEach((w, i) => {
      const come = sm(((say - 0.07) / 0.14) * 1.7 - (i / n) * 0.7); if (come <= 0) return;
      const read = sm(((say - 0.24) / 0.58) * (n + 3) / 4 - i / 4), y = w.y - 0.36 * T.fs;
      c.save(); c.globalAlpha = come * (0.3 + 0.7 * read); c.translate(w.x + w.w / 2, y + (1 - come) * 0.25 * T.fs); c.scale(Math.max(0.001, Math.sin((come * Math.PI) / 2)), 1); c.fillText(w.t, -w.w / 2, 0.36 * T.fs); c.restore();
    });
    // A thin line below fills as you read.
    const top = T.mid + T.h / 2 + 0.7 * T.fs, foot = H > W ? 0.8 * H : 0.95 * H, len = foot - top, there = sm((say - 0.2) / 0.1);
    if (len > 20 && zoom === 1) { const lw = Math.max(1, T.fs * 0.035), x = W / 2 - lw / 2; c.globalAlpha = 0.25 * there; c.fillRect(x, top, lw, len); c.globalAlpha = there; c.fillRect(x, top, lw, len * clamp((say - 0.24) / 0.7)); }
    c.restore(); if ('letterSpacing' in c) c.letterSpacing = '0px';
  }
  // Photos from our events, flown past you as you scroll. Each leaves the middle small, soft and faint, and travels in a straight line,
  // growing exactly as fast as it moves outward, so it reads as depth. A few at a time, each one once.
  photos(g, W, H, T, say, q) {
    if (!this.shots) this.shots = [...this.rootEl.querySelectorAll('[data-photo]')].map((im) => ({ im }));
    const clamp = (v) => Math.min(1, Math.max(0, v)), sm = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, tall = H > W;
    // Where each one sets out from, as a share of the screen from its middle, and how wide it starts.
    const ways = [[-0.105, -0.12, 0.04], [0.085, -0.135, 0.05], [0.145, 0.03, 0.045], [-0.045, 0.145, 0.05], [-0.14, -0.015, 0.05], [0.05, 0.15, 0.04], [-0.02, -0.15, 0.05], [0.14, -0.05, 0.05]]; // clear of the list and the link in the lower corners
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i], im = s.im, t = (say - 0.1 - i * 0.082) / 0.46 + q * 0.7; if (t <= 0 || t > 1.15 || !im.complete || !im.naturalWidth) continue;
      if (!s.far) { const c = document.createElement('canvas'), z = 40 / im.naturalWidth; c.width = 40; c.height = Math.round(im.naturalHeight * z); const f = c.getContext('2d'); f.imageSmoothingQuality = 'high'; f.drawImage(im, 0, 0, c.width, c.height); f.globalCompositeOperation = 'saturation'; f.fillStyle = '#808080'; f.fillRect(0, 0, 40, c.height); f.globalCompositeOperation = 'screen'; f.fillStyle = '#241c5c'; f.fillRect(0, 0, 40, c.height); f.globalCompositeOperation = 'multiply'; f.fillStyle = '#9a8ce0'; f.fillRect(0, 0, 40, c.height); s.far = c; }
      const [dx, dy, w0] = ways[i % ways.length], k = Math.pow(tall ? 14 : 20, t), pw = (tall ? 2.1 : 1) * w0 * W * k, ph = (pw * im.naturalHeight) / im.naturalWidth;
      const x = W / 2 + dx * (tall ? 1.7 : 1) * W * k, y = T.mid + dy * (tall ? 0.8 : 1) * H * k;
      if (x + pw / 2 < 0 || x - pw / 2 > W || y + ph / 2 < 0 || y - ph / 2 > H) continue;
      // On phones the list sits above and the link below, so there they fade before they reach either.
      const room = tall ? sm((y - ph / 2 - 0.12 * H) / (0.07 * H)) * sm((0.89 * H - y - ph / 2) / (0.07 * H)) : 1; if (room < 0.01) continue;
      const see = room * sm(t / 0.24), clear = sm((t - 0.12) / 0.26), r = Math.min(20, pw * 0.03);
      g.save(); g.beginPath(); if (g.roundRect) g.roundRect(x - pw / 2, y - ph / 2, pw, ph, r); else g.rect(x - pw / 2, y - ph / 2, pw, ph); g.clip();
      if (clear < 1) { g.globalAlpha = see; g.drawImage(s.far, x - pw / 2, y - ph / 2, pw, ph); }
      if (clear > 0) { g.globalAlpha = see * clear; g.drawImage(im, x - pw / 2, y - ph / 2, pw, ph); }
      g.restore();
    }
    g.globalAlpha = 1;
  }
  drawWords(u, now, still, white) {
    const cv = this.cvEl, W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    const dpr = Math.min(devicePixelRatio || 1, 1.5, Math.max(1, Math.sqrt(1.7e6 / (W * H)))), pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    if (!this.ink) this.ink = document.createElement('canvas');
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    if (this.ink.width !== pw || this.ink.height !== ph) { this.ink.width = pw; this.ink.height = ph; }
    if (!this.metrics) this.measure();
    if (!this.arts || this.arts.some((a, i) => !a && this.imgs[i].complete && this.imgs[i].naturalWidth)) this.tint();
    const clamp = (v) => Math.min(1, Math.max(0, v)), sm = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, time = still ? 0 : (now - this.t0) / 1000;
    let k = 0; this.words.forEach((w, i) => { if (u >= w.a) k = i; });
    const w = this.words[k], m = this.metrics[k], g = cv.getContext('2d'), portrait = H > W;
    const rise = w.logo ? 1 : clamp((u - w.a) / (w.b - w.a)), q = clamp((u - w.c) / (w.d - w.c));
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;

    if (w.logo) {
      const p = clamp((u - w.a) / (w.m - w.a));
      if (this.pose(W, H, p, q, time).done) g.clearRect(0, 0, W, H);
      else if (!this.logoGL(g, W, H, pw, ph, p, q, time)) { this.art(g, 2, W, H, time, 1.12, 0); this.logo(g, W, H, p, q, time); }
      return;
    }
    const fs = Math.min(((portrait ? 0.93 : 0.9) * W) / m.width, H * (portrait ? 0.34 : 0.52)), base = H * (portrait ? 0.47 : 0.45) + 0.36 * fs, x0 = (W - m.width * fs) / 2;
    const say = w.says ? this.say || 0 : 0, told = say > 0.02 ? this.toldFor(W, H) : null, through = told && q > 0;
    const px = through ? told.x : x0 + m.x * fs, py = through ? told.y : base - w.y * fs, thick = through ? told.thick : m.thick * fs, tallest = through ? told.fs * 0.3 : 0.3 * fs;
    const full = 1.3 * Math.max(W / thick, H / tallest), zoom = Math.exp(Math.log(full) * Math.pow(q, 1.35));
    const drawn = q < 1 && u >= w.a, covered = zoom >= full / 1.12;

    // The world you are in.
    if (k === 0) { g.fillStyle = '#17162f'; g.fillRect(0, 0, W, H); }
    else this.art(g, k - 1, W, H, time, 1.12, 0);
    if (told && q < 1) this.photos(g, W, H, told, say, q);
    if (!drawn && q < 1) return;

    const letters = (c, alphaRows) => {
      const e = sm(q * 1.5), cx = px + (W / 2 - px) * e, cy = py + (H / 2 - py) * e;
      const breathe = 0.95 + 0.05 * clamp((u - w.a) / (w.c - w.a));
      c.save();
      c.translate(cx, cy); c.scale(zoom, zoom); c.translate(-px, -py);
      c.translate(W / 2, base - 0.36 * fs); c.scale(breathe, breathe); c.translate(-W / 2, -(base - 0.36 * fs));
      c.font = `500 ${fs}px ${FAMILY}`; c.textBaseline = 'alphabetic'; c.fillStyle = '#000';
      // Each letter comes into focus and settles, one just after the other.
      const line = (dy, late, alpha) => {
        if (alpha <= 0.003) return;
        if (say > 0) {
          // Compete turns over, one letter after the other, and draws in to the middle.
          const mid = base - 0.36 * fs, n = w.t.length, small = 1 - 0.3 * sm(say / 0.2);
          for (let i = 0; i < n; i++) {
            const f = sm((say / 0.17) * 1.6 - (i / n) * 0.6); if (f >= 1) continue;
            const l = x0 + m.xs[i] * fs, half = ((i + 1 < n ? m.xs[i + 1] : m.width) - m.xs[i]) * fs * 0.5;
            c.save(); c.globalAlpha = alpha * (1 - f * f); c.translate(W / 2 + (l + half - W / 2) * small, mid + dy * small); c.scale(small * Math.max(0.001, Math.cos((f * Math.PI) / 2)), small); c.fillText(w.t[i], -half, 0.36 * fs); c.restore();
          }
          return;
        }
        c.save(); c.globalAlpha = alpha;
        const n = w.t.length, blurred = rise < 1 ? this.softLetters(k) : null;
        for (let i = 0; i < n; i++) { const r = clamp(rise * 1.75 - (i / n) * 0.65 - late), o = 1 - Math.pow(1 - r, 2.6), soft = (1 - o) * 3; const left = cx + (x0 + m.xs[i] * fs - px) * zoom, right = cx + (x0 + (i + 1 < n ? m.xs[i + 1] : m.width) * fs + 0.08 * fs - px) * zoom; if (r > 0 && right > -40 && left < W + 40) { c.globalAlpha = alpha * sm(r * 1.25); const x = x0 + m.xs[i] * fs, y = base + dy + (1 - o) * 0.13 * fs, a = c.globalAlpha;
          if (soft < 0.01) c.fillText(w.t[i], x, y);
          else {
            const j = Math.min(2, Math.floor(soft)), f = soft - j, z = fs / 120;
            c.globalCompositeOperation = 'lighter';
            [[j, 1 - f], [j + 1, f]].forEach(([n, part]) => { if (part < 0.01) return; c.globalAlpha = a * part; if (!n) c.fillText(w.t[i], x, y); else { const im = blurred[i][n - 1]; c.drawImage(im, x - 30 * z, y - (30 + 120 * 0.82) * z, im.width * z, im.height * z); } });
            c.globalCompositeOperation = 'source-over';
          } } }
        c.restore();
      };
      // On tall phone screens the word repeats above and below, so it still fills the view.
      if (portrait && alphaRows) for (const r of [-2, -1, 1, 2]) line(r * fs * 0.98, 0.06 * Math.abs(r), (Math.abs(r) === 1 ? 0.3 : 0.12) * (1 - clamp(q * 4)));
      line(0, 0, 1);
      c.restore();
    };

    if (covered) this.art(g, k, W, H, time, 1.12, 0);
    else {
      const c = this.ink.getContext('2d');
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
      if (!through) letters(c, true);
      if (told) this.tell(c, told, say, W, H, through ? zoom : 1, sm(q * 1.5));
      // Paint the next world only where the letters are.
      c.globalCompositeOperation = 'source-atop';
      const near = 1.12 + 0.3 * (1 - sm(q)), rib = told ? 1 - sm(say / 0.17) : 1 - sm(q * 1.25), plain = sm((q - 0.2) / 0.5);
      if (plain < 1) this.art(c, k, W, H, time, near, rib, this.lifted, 1);
      this.art(c, k, W, H, time, near, rib, this.arts, plain);
      // Small type needs one light, even colour. It opens up into the next world as you fly in.
      if (told) { c.globalAlpha = sm((say - 0.07) / 0.1) * (1 - sm((q - 0.25) / 0.4)); c.fillStyle = '#efecfa'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
      c.globalCompositeOperation = 'source-over';
      g.drawImage(this.ink, 0, 0, W, H);
    }
    if (white > 0) { g.fillStyle = `rgba(23,22,47,${white})`; g.fillRect(0, 0, W, H); }
  }

  /* ---------- light between sections ---------- */
  glow() {
    const vh = innerHeight, clamp = (v) => Math.min(1, Math.max(0, v)), live = this.pin.matches;
    const enter = (el) => { const b = el.getBoundingClientRect(); return clamp((vh - b.top) / Math.min(vh, b.height)); };
    const a = enter(this.duskEl.parentElement), f = enter(this.poolEl.parentElement);
    this.duskEl.style.transform = live ? `translateY(${16 * (1 - a)}%) scaleY(${0.68 + 0.32 * a})` : 'none';
    const p = live ? clamp((f - 0.2) / 0.8) : 1;
    this.poolEl.style.opacity = p; this.poolEl.style.transform = `translateY(${12 * (1 - p)}%)`;
  }

  /* ---------- the footer ---------- */
  // Every piece waits until it scrolls into view, then comes in from the top down, a beat apart.
  footerIn() {
    const foot = this.rootEl.querySelector('#footer'), els = [...foot.querySelectorAll('[data-f]')], armed = new Map();
    const ease = 'cubic-bezier(.215,.61,.355,1)', long = 'cubic-bezier(.16,1,.3,1)';
    const add = (list, el, from, duration, easing, late) => { const a = el.animate([from, {}], { duration, easing, delay: late || 0, fill: 'backwards' }); a.pause(); list.push(a); };
    const arm = (el) => {
      const list = [], kind = el.dataset.f;
      if (kind === 'block') add(list, el, { opacity: 0, filter: 'blur(10px)', translate: '0 16px' }, 900, ease);
      if (kind === 'words') { const w = [...el.querySelectorAll('.w')], gap = Math.min(40, 800 / w.length); w.forEach((x, i) => { x.style.display = 'inline-block'; add(list, x, { opacity: 0, filter: 'blur(8px)', translate: '0 .3em' }, 800, ease, i * gap); }); }
      if (kind === 'line-x') add(list, el, { scale: '0 1' }, 1600, long);
      if (kind === 'line-y') add(list, el, { scale: '1 0' }, 1600, long);
      if (kind === 'goo') { this.goo(el, false); }
      armed.set(el, list);
    };
    const begin = (el, late) => { const list = armed.get(el); if (!list) return; armed.delete(el); if (el.dataset.f === 'goo') this.goo(el, true); list.forEach((a) => { a.effect.updateTiming({ delay: a.effect.getTiming().delay + late }); a.play(); }); };
    const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting && armed.has(e.target)).sort((a, b) => Math.round(a.boundingClientRect.top / 8) - Math.round(b.boundingClientRect.top / 8) || a.boundingClientRect.left - b.boundingClientRect.left).forEach((e, i) => begin(e.target, Math.min(i * 60, 600))), { root: document, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => { arm(el); io.observe(el); });
    // Scroll back above the footer and it is ready to play again.
    const back = new IntersectionObserver(([e]) => { if (e.isIntersecting || e.boundingClientRect.top < 0) return; els.forEach((el) => { if (!armed.has(el)) { io.unobserve(el); arm(el); io.observe(el); } }); });
    back.observe(foot); this.ios.push(io, back);
    const show = () => els.forEach((el) => begin(el, 0)); foot.addEventListener('focusin', show); (this.off = this.off || []).push(() => foot.removeEventListener('focusin', show));
  }
  // The closing line gathers out of a blur, like ink drawing together, one row after the other.
  goo(el, play) {
    const rows = [...el.querySelectorAll('.ln')], NS = 'http://www.w3.org/2000/svg'; cancelAnimationFrame(this.gooRaf);
    if (!play) { rows.forEach((r) => { r.style.opacity = 0; r.style.filter = ''; }); return; }
    if (!this.gooFx) {
      const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
      this.gooFx = rows.map((_, i) => {
        const f = document.createElementNS(NS, 'filter'), b = document.createElementNS(NS, 'feGaussianBlur'), m = document.createElementNS(NS, 'feColorMatrix');
        for (const [k, v] of [['id', 'goo' + i], ['x', '-50%'], ['y', '-150%'], ['width', '200%'], ['height', '400%'], ['color-interpolation-filters', 'sRGB']]) f.setAttribute(k, v);
        m.setAttribute('type', 'matrix'); f.append(b, m); svg.append(f); return { b, m };
      });
      el.append(svg);
    }
    const t0 = performance.now();
    const step = (now) => {
      let busy = false;
      rows.forEach((r, i) => {
        const t = Math.max(0, (now - t0) / 1000 - 0.1 - i * 0.1), { b, m } = this.gooFx[i];
        if (t >= 1.2) { r.style.filter = ''; r.style.opacity = ''; return; }
        busy = true;
        const soft = 50 * Math.pow(1 - t / 1.2, 4), o = Math.min(1, Math.max(0, (t - 0.78) / 0.42));
        b.setAttribute('stdDeviation', soft.toFixed(2)); m.setAttribute('values', `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${20 - 19 * o} ${-8 * (1 - o)}`);
        r.style.filter = `url(#goo${i})`; r.style.opacity = 1;
      });
      this.gooRaf = busy ? requestAnimationFrame(step) : 0;
    };
    this.gooRaf = requestAnimationFrame(step);
  }
  // The mark never stops floating. It leans towards the pointer on a soft spring and drifts with the scroll, its glows at other depths.
  sway(now, dt) {
    if (!this.floats) {
      const foot = this.rootEl.querySelector('#footer'); this.floats = [...foot.querySelectorAll('[data-z]')]; this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
      const move = (e) => { if (e.pointerType !== 'mouse') return; const b = foot.getBoundingClientRect(); this.lean.tx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1)); this.lean.ty = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1)); };
      const rest = () => { this.lean.tx = this.lean.ty = 0; };
      foot.addEventListener('pointermove', move, { passive: true }); foot.addEventListener('pointerleave', rest);
      (this.off = this.off || []).push(() => { foot.removeEventListener('pointermove', move); foot.removeEventListener('pointerleave', rest); });
      this.footEl = foot;
    }
    const b = this.footEl.getBoundingClientRect(), vh = innerHeight; if (b.top > vh + 80 || b.bottom < -80) return;
    const c = this.lean, h = Math.min(dt / 1000, 1 / 30), k = innerWidth <= 800 ? 0.6 : Math.min(1.2, innerWidth / 1728);
    c.vx += ((c.tx - c.x) * 26 - c.vx * 6.5) * h; c.vy += ((c.ty - c.y) * 26 - c.vy * 6.5) * h; c.x += c.vx * h; c.y += c.vy * h;
    const w = ((now - this.t0) / 6500) * Math.PI * 2, d = this.pin.matches ? Math.max(-1.5, Math.min(1.5, (b.top + b.height / 2 - vh / 2) / vh)) : 0;
    for (const el of this.floats) {
      const z = +el.dataset.z, lean = z === 0.5 ? 22 : 9.9 * z;
      el.style.translate = `${((Math.sin(w * 0.61 + 1.3) * 3 + c.x * lean) * k).toFixed(2)}px ${((Math.sin(w) * 9 + c.y * lean + d * 80 * z) * k).toFixed(2)}px`;
    }
  }

  /* ---------- smooth scrolling ---------- */
  glideTo(y, soft) {
    this.target = Math.max(0, Math.min(document.scrollingElement.scrollHeight - innerHeight, y));
    this.soft = soft || 165;
    if (this.quiet.matches) { window.scrollTo({ top: this.target, behavior: 'instant' }); return; }
    if (this.glide) return;
    this.pos = scrollY; let last = 0;
    const step = (now) => {
      const dt = last ? Math.max(1, now - last) : 8; last = now;
      this.pos += (this.target - this.pos) * (1 - Math.exp(-dt / this.soft));
      const done = Math.abs(this.target - this.pos) < 0.6;
      window.scrollTo({ top: done ? this.target : this.pos, behavior: 'instant' });
      this.glide = done ? 0 : requestAnimationFrame(step);
    };
    this.glide = requestAnimationFrame(step);
  }
  smoothWheel(on) {
    const stop = () => { cancelAnimationFrame(this.glide); this.glide = 0; this.riding = false; };
    on(window, 'wheel', (e) => {
      // The last breath of a trackpad swipe should not cut a ride short, but a real scroll takes over.
      if (this.riding) { if (Math.abs(e.deltaY) < 4 && e.cancelable) { e.preventDefault(); return; } stop(); }
      if (!this.pin.matches || e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey || e.metaKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return stop();
      // Small pixel steps come from a trackpad, which already has its own momentum.
      if (!this.glide && e.deltaMode === 0 && Math.abs(e.deltaY) < 40) return;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      const from = this.glide && Math.sign(this.target - this.pos) === Math.sign(dy) ? this.target : scrollY;
      e.preventDefault();
      this.glideTo(from + dy);
    }, { passive: false });
    on(window, 'touchstart', () => { this.touching = true; }, { passive: true }); ['touchend', 'touchcancel'].forEach((t) => on(window, t, (e) => { this.touching = e.touches.length > 0; this.movedAt = performance.now(); }, { passive: true }));
    ['pointerdown', 'touchstart', 'keydown', 'resize', 'pagehide'].forEach((t) => on(window, t, stop, { passive: true, capture: true }));
  }
  goTo(u) { this.ride(this.trackEl.getBoundingClientRect().top + scrollY + u * this.stageEl.offsetHeight); }
  // A longer trip, for links: it gathers speed, covers the distance quickly, then takes its time arriving.
  ride(y, then) {
    cancelAnimationFrame(this.glide); this.glide = 0;
    const from = scrollY, to = Math.max(0, Math.min(document.scrollingElement.scrollHeight - innerHeight, y)), far = Math.abs(to - from) / innerHeight;
    if (this.quiet.matches || far < 0.01) { window.scrollTo({ top: to, behavior: 'instant' }); if (then) then(); return; }
    const ms = Math.min(2600, 750 + 540 * Math.sqrt(far)); let t0 = 0; this.riding = true;
    const step = (now) => {
      t0 = t0 || now - 8; const t = Math.min(1, (now - t0) / ms), p = 1 - Math.pow(1 - t, 3) * (1 + 3 * t);
      window.scrollTo({ top: from + (to - from) * p, behavior: 'instant' });
      this.glide = t < 1 ? requestAnimationFrame(step) : 0;
      if (t >= 1) { this.riding = false; if (then) then(); }
    };
    this.glide = requestAnimationFrame(step);
  }
  // Links to a place on this page ride there instead of jumping.
  links(on) {
    on(this.rootEl, 'click', (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = a.getAttribute('href').slice(1), el = id === 'top' ? this.rootEl : this.rootEl.querySelector('#' + id); if (!el) return;
      e.preventDefault(); history.pushState(null, '', '#' + id);
      let y = id === 'top' ? 0 : el.getBoundingClientRect().top + scrollY;
      if (id === 'programs' && this.pin.matches) y += 0.2 * this.stageEl.offsetHeight;
      // The keyboard carries on from where you land.
      const land = id === 'team' ? this.rootEl.querySelector('.crew') : el;
      this.ride(y, () => { land.setAttribute('tabindex', '-1'); land.focus({ preventScroll: true }); });
    });
  }
  // The drop-downs open under a mouse, a click or the keyboard, one at a time.
  drops(on) {
    const all = [...this.rootEl.querySelectorAll('.drop')];
    const set = (el, open) => { clearTimeout(el.wait); el.hovered = false; if (open) all.forEach((o) => { if (o !== el) set(o, false); }); el.classList.toggle('open', open); el.firstElementChild.setAttribute('aria-expanded', open); };
    all.forEach((el) => {
      const button = el.firstElementChild, items = [...el.querySelectorAll('a')], isOpen = () => el.classList.contains('open');
      on(el, 'pointerenter', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(el.wait); if (!isOpen()) { set(el, true); el.hovered = true; } });
      on(el, 'pointerleave', (e) => { if (e.pointerType === 'mouse') el.wait = setTimeout(() => set(el, false), 240); });
      // The mouse has already opened it, so the first click keeps it open.
      on(button, 'click', () => { if (el.hovered) el.hovered = false; else set(el, !isOpen()); });
      items.forEach((a) => on(a, 'click', () => set(el, false)));
      on(el, 'focusout', (e) => { if (!el.contains(e.relatedTarget)) set(el, false); });
      on(el, 'keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) { button.focus(); set(el, false); }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault(); if (!isOpen()) set(el, true);
        const n = items.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1); (n < 0 ? button : items[Math.min(n, items.length - 1)]).focus();
      });
    });
    on(document, 'pointerdown', (e) => all.forEach((el) => { if (!el.contains(e.target)) set(el, false); }));
  }

  /* ---------- entrances, carried over from the original site ---------- */
  reveals() {
    if (this.quiet.matches || !Element.prototype.animate || !window.IntersectionObserver) return;
    const soft = 'cubic-bezier(.32,0,.22,1)', settle = 'cubic-bezier(.16,1,.3,1)', seen = new Set();
    const play = (el, frames, duration, delay, easing) => { if (el && !el.matches(':focus-within')) el.animate(frames, { duration, delay, easing, fill: 'backwards' }); };
    const sharp = (el, d) => play(el, [{ filter: 'blur(4px)', opacity: 0, translate: '0 5px' }, { filter: 'blur(0px)', opacity: 1, translate: '0 0' }], 1100, d, soft);
    const run = {
      nav: (el, d) => play(el, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], 900, d, 'cubic-bezier(.65,0,.35,1)'),
      sharp,
      words: (el, d) => { const w = [...el.querySelectorAll('.w')], gap = Math.min(55, 620 / w.length); w.forEach((x, i) => play(x, [{ opacity: 0, filter: 'blur(5px)' }, { opacity: 1, filter: 'blur(0px)' }], 1150, d + i * gap, soft)); },
      beacon: (el) => {
        play(el.querySelector('.grid'), [{ clipPath: 'inset(49% 49%)', opacity: 0.12 }, { clipPath: 'inset(0)', opacity: 1 }], 1600, 0, settle);
        play(el.querySelector('.mark'), [{ opacity: 0.12, scale: '.92' }, { opacity: 1, scale: '1' }], 1250, 40, settle);
      },
      monument: (el) => play(el, [{ opacity: 0, translate: '0 16%', clipPath: 'inset(100% 0 0)' }, { opacity: 0.12, translate: '0 0', clipPath: 'inset(0% 0 0)' }], 1350, 230, settle),
    };
    this.showpieces(settle, soft); this.footerIn();
    const all = [...this.rootEl.querySelectorAll('[data-r]')], foot = this.rootEl.querySelector('#footer');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting || seen.has(e.target)) return;
      seen.add(e.target); io.unobserve(e.target); run[e.target.dataset.r](e.target, +e.target.dataset.d || 0);
    }));
    all.forEach((el) => io.observe(el));
    // The footer plays again each time you come back to it.
    const again = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) return;
      all.forEach((el) => { if (foot.contains(el) && seen.delete(el)) io.observe(el); });
    });
    again.observe(foot); this.ios.push(io, again);
  }
  // The events and the closing logo wait, hidden, until they are properly in view, and play again when you come back down.
  showpieces(settle, soft) {
    let list = null;
    const add = (el, frames, duration, delay, easing) => { if (!el) return; const a = el.animate(frames, { duration, delay, easing: easing || settle, fill: 'backwards' }); a.pause(); list.push(a); };
    const rise = (els, delay, gap, from) => els.forEach((c, i) => add(c, [{ translate: '0 115%', clipPath: 'inset(-10% -8% 95% -8%)', ...(from ? { color: from } : {}) }, { translate: '0 0', clipPath: 'inset(-10% -8% -25% -8%)' }], 1050, delay + i * gap));
    // Nine slats of glass open across each picture.
    const N = 9, slats = Array.from({ length: 19 }, (_, f) => {
      const p = []; for (let i = 0; i < N; i++) { const t = Math.min(1, Math.max(0, (f / 18) * 1.7 - (i / N) * 0.7)), e = 1 - Math.pow(1 - t, 3), a = (i / N) * 100, b = a + (100 / N) * e; p.push(`${a}% 100%`, `${a}% 0%`, `${b}% 0%`, `${b}% 100%`); }
      return { clipPath: `polygon(${p.join(',')})` };
    });
    const longest = (path) => Math.max(...path.getAttribute('d').split(/(?=M)/).map((d) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); return p.getTotalLength(); }));
    const make = {
      title: (el) => rise([...el.querySelectorAll('.c')], 0, 17, '#b0a6f4'),
      arrows: (el) => [...el.children].forEach((b, i) => {
        add(b, [{ scale: '0 1', opacity: 0 }, { scale: '1 1', opacity: 1 }], 800, 420 + i * 90); b.style.transformOrigin = i ? '0 50%' : '100% 50%';
        add(b.firstElementChild, [{ translate: i ? '-26px 0' : '26px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], 900, 640 + i * 90);
      }),
      card: (el) => {
        const [frame, name, when] = el.children, svg = frame.querySelector('svg');
        add(frame, slats, 1250, 0, 'linear');
        add(frame, [{ translate: '70px 0' }, { translate: '0 0' }], 1500, 0);
        add(frame.querySelector('img'), [{ scale: '1.45' }, { scale: '1' }], 2100, 0);
        add(frame.querySelector('.fl'), [{ opacity: 1 }, { opacity: 0 }], 1500, 450, soft);
        add(svg, [{ scale: '.55', opacity: 0 }, { opacity: 1, offset: 0.25 }, { scale: '1', opacity: 1 }], 1700, 480);
        [...svg.children].forEach((p, i) => {
          if (p.localName === 'circle') { p.style.transformBox = 'fill-box'; p.style.transformOrigin = 'center'; add(p, [{ scale: '0' }, { scale: '1.7', offset: 0.55 }, { scale: '1' }], 620, 1350 + i * 90, 'ease-out'); }
          else if (p.hasAttribute('stroke-dasharray')) add(p, [{ opacity: 0 }, { opacity: 1 }], 800, 1450, 'ease-out');
          else { const L = longest(p).toFixed(1); add(p, [{ strokeDasharray: `0 ${L}`, fillOpacity: 0 }, { fillOpacity: 0, offset: 0.6 }, { strokeDasharray: `${L} ${L}`, fillOpacity: 1 }], 1700, 520 + i * 110, 'cubic-bezier(.6,0,.2,1)'); }
        });
        rise([...name.querySelectorAll('.w')], 560, 34); rise([...when.querySelectorAll('.w')], 900, 34, '#b0a6f4');
      },
      follow: (el) => { rise([...el.querySelectorAll('.w')], 0, 60); add(el.querySelector('i'), [{ scale: '0 1' }, { scale: '1 1' }], 1100, 160); },
    };
    const els = [...this.rootEl.querySelectorAll('[data-s]')], armed = new Map(), arm = (el) => { list = []; make[el.dataset.s](el); armed.set(el, list); };
    const begin = (el, late) => { const l = armed.get(el); if (!l) return; armed.delete(el); l.forEach((a) => { if (late) a.effect.updateTiming({ delay: a.effect.getTiming().delay + late }); a.play(); }); };
    const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.left - b.boundingClientRect.left).forEach((e, i) => begin(e.target, e.target.dataset.s === 'card' ? i * 130 : 0)), { root: document, rootMargin: innerHeight < 1700 ? '0px 0px -14% 0px' : '0px' });
    els.forEach((el) => { arm(el); io.observe(el); });
    const back = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top < innerHeight - 4) return;
      els.forEach((el) => { if (e.target.contains(el) && !armed.has(el)) { arm(el); io.unobserve(el); io.observe(el); } });
    }), { root: document });
    const events = this.rootEl.querySelector('#events'), foot = this.rootEl.querySelector('#footer');
    back.observe(events); back.observe(foot); this.ios = [io, back];
    // Never leave something hidden once the keyboard reaches it.
    [events, foot].forEach((x) => { const f = () => els.forEach((el) => { if (x.contains(el)) begin(el, 0); }); x.addEventListener('focusin', f); this.off.push(() => x.removeEventListener('focusin', f)); });
  }
  // Pictures and drawings lean gently towards the pointer.
  lean(on) {
    const set = (el, e) => { const b = el.getBoundingClientRect(); el.style.setProperty('--mx', (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3)); el.style.setProperty('--my', (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3)); };
    [...this.railEl.children].forEach((el) => {
      on(el, 'pointermove', (e) => { if (e.pointerType === 'mouse' && !this.quiet.matches) set(el, e); });
      on(el, 'pointerleave', () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); });
    });
  }
  drawLight(time) {
    const W = 1200, H = 48, g = this.lightEl.getContext('2d'), bell = (x) => { const n = (x < 0 ? -x : x) * 256; return n < 1023 ? this.curve[n | 0] : 0; };
    if (!this.curve) this.curve = Float32Array.from({ length: 1024 }, (_, n) => Math.exp(-(((n + 0.5) / 256) ** 2)));
    if (!this.lut) {
      const stops = [[0, 16, 14, 36], [0.16, 30, 28, 66], [0.34, 74, 68, 132], [0.52, 122, 100, 178], [0.68, 182, 110, 168], [0.84, 224, 172, 212], [1, 243, 241, 235]];
      this.lut = new Uint8Array(768); for (let n = 0; n < 256; n++) { const t = n / 255; let j = 0; while (stops[j + 1][0] < t) j++; const f = (t - stops[j][0]) / (stops[j + 1][0] - stops[j][0]); for (let z = 0; z < 3; z++) this.lut[n * 3 + z] = stops[j][z + 1] + (stops[j + 1][z + 1] - stops[j][z + 1]) * f; }
    }
    if (!this.img) this.img = g.createImageData(W, H);
    const px = this.img.data, t = (time / 8 + 0.36) % 1, center = 0.5 + (t - 0.5) * 1.38;
    const aspect = (this.lightEl.clientWidth || 1440) / (this.lightEl.clientHeight || 900), kx = Math.min(1, aspect / 1.6);
    for (let i = 0; i < W; i++) {
      const x = (i / W - 0.5) * kx + 0.5, ridge = 47 * x, u = ridge - Math.floor(ridge), f = 0.5 - u;
      const gain = 1 + 0.36 * f + bell(u * 21) * 0.1 - bell((1 - u) * 18) * 0.055;
      let dx = x - center; dx -= Math.round(dx / 1.38) * 1.38;
      const core = bell(dx / 0.209), halo = bell(dx / 0.32), side = bell((Math.abs(dx) - 0.625) / 0.231);
      const hi = 0.355 + 1.17 * dx - 0.185 * f, top = 0.24 + 0.24 * Math.sin(dx * 4.553 - 2.7), sp = 0.35 - 0.15 * Math.sin(dx * 4.553) - 0.1 * f;
      for (let j = 0, k = i * 4; j < H; j++, k += 4 * W) {
        const y = (j + 0.5) / H, b = bell((y - hi) * 3.2) * halo, l = bell((y - hi) * 6.85) * core + 0.33 * b, d = bell((y - sp) * 1.95) * side;
        const base = (66 + 78 * bell((y - top - 0.08 * f) * 2.64) + 72 * d + 24 * y + 22 * bell((y - 0.48) * 3)) * gain - 45 * halo * bell((y - hi - 0.32) * 3.8);
        const v = Math.max(0, Math.min(255, (base * 0.62 + 200 * l - 20) | 0)) * 3, c = d * 70; px[k] = this.lut[v] - c * 0.35; px[k + 1] = this.lut[v + 1] + c * 0.5; px[k + 2] = this.lut[v + 2] + c * 0.35; px[k + 3] = 255;
      }
    }
    g.putImageData(this.img, 0, 0);
  }
  // A stand-in figure seen through ribbed glass. k = 0 is fully ribbed, k = 1 is clear. Everything is measured in picture heights, so nobody is squashed.
  paintPerson(i) {
    const el = this.els && this.els[i]; if (!el) return;
    const W = el.width, H = el.height, g = el.getContext('2d'), im = g.createImageData(W, H), d = im.data, k = this.k[i];
    const seed = Math.sin(i * 91.7 + 3) * 0.5 + 0.5, side = i % 2 ? 1 : -1, tall = 0.35 + seed * 0.03, wide = 0.285 + seed * 0.025, neck = 0.056 + seed * 0.006;
    const ramps = [[[10, 14, 46], [42, 84, 186], [176, 216, 244]], [[14, 10, 42], [80, 62, 172], [208, 196, 250]], [[8, 20, 56], [44, 118, 196], [186, 228, 246]]], R = ramps[i % 3];
    const st = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
    const top = tall + 0.158, chin = tall + 0.118;
    for (let x = 0; x < W; x++) {
      const X = (x + 0.5 - W / 2) / H, u = X * 33 + 40, f = u - Math.floor(u) - 0.5, sx = X + f * 0.05 * (1 - k), rib = 1 + (0.34 * -f - 0.3 * Math.exp(-((0.5 - Math.abs(f)) * 14))) * (1 - k * 0.94);
      const ax = Math.abs(sx);
      // Where neck and shoulders begin, at this distance from the middle: a slope from the neck into a rounded shoulder.
      const slope = ax < neck ? 0 : 0.07 * st(neck * 0.8, wide * 0.85, ax) + 0.026 * st(neck * 0.95, neck * 2.1, ax), round = Math.max(0, (ax - wide * 0.52) / (wide * 0.48));
      const edge = ax < neck ? tall : top + slope + (round < 1 ? 0.2 * (1 - Math.sqrt(1 - round * round)) : 0.2 + (round - 1) * 4), soft = 0.006 + 0.03 * (1 - k);
      for (let y = 0; y < H; y++) {
        const v = (y + 0.5) / H, q = (y * W + x) * 4;
        const jaw = 1 - 0.17 * st(tall, chin, v), hx = sx / (0.09 * jaw), hy = (v - tall) / 0.12, head = Math.sqrt(hx * hx + hy * hy);
        const mh = 1 - st(1 - soft * 7, 1 + soft * 7, head), mb = st(edge - soft, edge + soft, v) * (1 - st(neck - soft, neck + soft, ax) * (1 - st(top - 0.03, top + 0.012, v)));
        let l = 0.46 + 0.36 * Math.exp(-(((sx - side * 0.24) * 3.3) ** 2) - ((v - 0.24) * 2) ** 2) - 0.2 * v;
        const turn = (side * sx) / wide, lb = 0.2 + 0.4 * st(-0.9, 1.05, turn * 0.95 - (v - top - 0.1) * 2.1) - 0.17 * Math.exp(-(((v - chin - 0.022) * 15) ** 2) - (sx * 13) ** 2);
        const lh = 0.31 + 0.47 * st(-0.95, 1.05, side * hx * 0.78 - hy * 0.52) - 0.07 * st(0.45, 1, hy);
        l = l + (lb - l) * mb; l = l + (lh - l) * mh;
        l = Math.max(0, Math.min(1, l * rib));
        const a = (1 - l) * (1 - l), b = 2 * l * (1 - l) * 1.12, c = l * l, n = (((x * 73 + y * 151 + x * y * 7) % 13) - 6) * 0.6;
        for (let z = 0; z < 3; z++) d[q + z] = R[0][z] * a + R[1][z] * b + R[2][z] * c + n;
        d[q + 3] = 255;
      }
    }
    g.putImageData(im, 0, 0);
  }

  slide(d) {
    const r = this.railEl, c = r && r.querySelector('article'); if (!c) return;
    r.scrollBy({ left: d * (c.offsetWidth + 8), behavior: this.quiet.matches ? 'auto' : 'smooth' });
  }
  // Finds the parts of the page this drives, and wires up the buttons.
  constructor(root) {
    this.rootEl = root;
    const get = (k) => root.querySelector(`[data-ref="${k}"]`), click = (k, f) => root.querySelectorAll(`[data-do="${k}"]`).forEach((el) => el.addEventListener('click', f));
    ['light', 'rail', 'dusk', 'pool', 'track', 'stage', 'cv', 'ui', 'head', 'wall', 'melt', 'still'].forEach((k) => { this[k + 'El'] = get(k); });
    ['art0', 'art1', 'art2'].forEach((k) => { this[k] = get(k); });
    this.caps = [0, 1, 2].map((n) => get('cap' + n)); this.tabs = [0, 1, 2].map((n) => get('tab' + n));
    this.cards = [...root.querySelectorAll('[data-card]')]; this.els = this.cards.map((el) => el.querySelector('canvas'));

    const menu = get('menu'), burger = root.querySelector('.burger');
    const setMenu = (open) => {
      burger.setAttribute('aria-expanded', open); if (this.shut) this.shut.cancel();
      if (open || menu.hidden || this.quiet.matches) { menu.hidden = !open; return; }
      this.shut = menu.animate({ clipPath: ['inset(0)', 'inset(0 0 100% 0)'] }, { duration: 450, easing: 'cubic-bezier(.5,0,.2,1)' });
      this.shut.onfinish = () => { menu.hidden = true; };
    };
    click('toggleMenu', () => setMenu(burger.getAttribute('aria-expanded') !== 'true')); click('closeMenu', () => setMenu(false));
    root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
    click('prev', () => this.slide(-1)); click('next', () => this.slide(1));
    for (let n = 0; n < 3; n++) click('go' + n, () => { if (this.pin.matches) this.goTo([0.2, 1.8, 6.85][n]); else { this.hold = n; this.kick(); } });

    const look = (n) => { this.hover = n; this.hoverU = this.u; if (this.quiet.matches) this.kick(); };
    this.cards.forEach((el, n) => {
      // Panels slide under a resting cursor while scrolling, so only a real move counts.
      el.addEventListener('mousemove', (e) => { if (e.movementX || e.movementY) look(n); });
      el.addEventListener('focus', () => look(n));
      el.addEventListener('click', () => { look(n); if (this.pin.matches) this.goTo(this.people0 - this.skip + ((n + 0.5) / this.cards.length) * (this.people1 - this.people0)); });
    });
  }
}

new Landing(document.querySelector('#top')).start();
