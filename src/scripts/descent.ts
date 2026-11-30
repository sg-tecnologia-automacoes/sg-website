// Motion for the descent page: eased scroll, the light stream, particles, drones, birds, reveals.
// Everything degrades to a still, normally scrolling page with prefers-reduced-motion.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const root = document.documentElement;
const scroller = document.getElementById('scroller') as HTMLElement;
const smooth = !reduce;
const DPR = Math.min(1.5, devicePixelRatio || 1);
const EASE = 'cubic-bezier(.2,.8,.2,1)';

if (smooth) root.classList.add('smooth');
if (fine && !reduce) root.classList.add('fine');

/* ---------------- Scroll ---------------- */
let cur = 0;
const setHeight = () => {
  if (smooth) document.body.style.height = `${scroller.offsetHeight}px`;
};
new ResizeObserver(setHeight).observe(scroller);
setHeight();

const topIn = (el: Element) => {
  // document position inside the scroller, independent of its transform
  return (el as HTMLElement).getBoundingClientRect().top + cur;
};

if (smooth) {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo(0, Math.round(topIn(el)));
    history.replaceState(null, '', `#${id}`);
    (el as HTMLElement).focus({ preventScroll: true });
  });
  // keep keyboard focus visible inside the fixed scroller
  document.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement;
    if (!scroller.contains(el) || el.classList.contains('scene')) return;
    const r = el.getBoundingClientRect();
    if (r.top < 70 || r.bottom > innerHeight - 40) window.scrollTo(0, Math.max(0, topIn(el) - innerHeight / 3));
  });
  history.scrollRestoration = 'manual';
  const jumpToHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && !scroller.contains(el)) return; // e.g. #start opens the onboarding dialog
    if (el) window.scrollTo(0, topIn(el));
  };
  requestAnimationFrame(jumpToHash);
  addEventListener('load', jumpToHash);
  addEventListener('hashchange', jumpToHash);
}

/* ---------------- Light stream (canvas streaks) ---------------- */
function sprite(stops: [number, string][]) {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 160;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 160);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr;
  g.fillRect(0, 0, 8, 160);
  return c;
}
const LIGHT = [
  sprite([[0, 'rgba(210,252,255,0)'], [0.35, 'rgba(240,254,255,.95)'], [1, 'rgba(120,225,255,0)']]),
  sprite([[0, 'rgba(0,150,245,0)'], [0.5, 'rgba(90,200,255,.85)'], [1, 'rgba(0,100,245,0)']]),
];

type Streak = { x: number; v: number; len: number; w: number; a: number; ph: number; s: HTMLCanvasElement };
class Fall {
  el: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  w = 0;
  h = 0;
  speed: number;
  body: boolean;
  streaks: Streak[] = [];
  constructor(el: HTMLCanvasElement) {
    this.el = el;
    this.ctx = el.getContext('2d')!;
    this.speed = parseFloat(el.dataset.speed || '1');
    this.body = el.hasAttribute('data-body');
    this.resize();
  }
  resize() {
    this.w = this.el.offsetWidth;
    this.h = this.el.offsetHeight;
    this.el.width = Math.max(1, Math.round(this.w * DPR));
    this.el.height = Math.max(1, Math.round(this.h * DPR));
    const n = Math.max(6, Math.round(this.w / 2.2) * 2);
    this.streaks = Array.from({ length: n }, () => ({
      x: Math.random() * this.w,
      v: 420 + Math.random() * 340,
      len: 60 + Math.random() * 220,
      w: 0.8 + Math.random() * 3.2,
      a: 0.18 + Math.random() * 0.55,
      ph: Math.random() * 4000,
      s: LIGHT[Math.random() < 0.45 ? 0 : 1],
    }));
  }
  draw(t: number) {
    const { ctx, w, h } = this;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);
    if (this.body) {
      // seam openings have no painted water behind them: lay down the stream's body first
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, 'rgba(0,110,245,.85)');
      g.addColorStop(0.2, 'rgba(0,160,250,.92)');
      g.addColorStop(0.5, 'rgba(160,240,255,1)');
      g.addColorStop(0.8, 'rgba(0,160,250,.92)');
      g.addColorStop(1, 'rgba(0,110,245,.85)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.streaks) {
      const span = h + s.len;
      const y = ((t * s.v * this.speed + s.ph) % span) - s.len;
      const edge = 1 - (Math.abs(s.x / w - 0.5) * 2) ** 2 * 0.6;
      ctx.globalAlpha = s.a * edge;
      ctx.drawImage(s.s, s.x, y, s.w, s.len);
      ctx.drawImage(s.s, s.x, y - span, s.w, s.len);
    }
    ctx.globalAlpha = 1;
  }
}

/* ---------------- Particles ---------------- */
type P = { u: number; v: number; r: number; ph: number; sp: number; c: number };
class Dust {
  el: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  kind: string;
  box: number[];
  ps: P[];
  w = 0;
  h = 0;
  constructor(el: HTMLCanvasElement) {
    this.el = el;
    this.ctx = el.getContext('2d')!;
    this.kind = el.dataset.kind!;
    this.box = el.dataset.box!.split(',').map((n) => parseFloat(n) / 100);
    const n = parseInt(el.dataset.n || '40', 10);
    this.ps = Array.from({ length: n }, () => ({
      u: Math.random(),
      v: Math.random(),
      r: Math.random(),
      ph: Math.random() * Math.PI * 2,
      sp: 0.4 + Math.random() * 0.8,
      c: Math.random(),
    }));
    this.resize();
  }
  resize() {
    this.w = this.el.offsetWidth;
    this.h = this.el.offsetHeight;
    this.el.width = Math.round(this.w * DPR);
    this.el.height = Math.round(this.h * DPR);
  }
  draw(t: number) {
    const { ctx, w, h, box } = this;
    const [bx, by, bw, bh] = box;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const k = w / 1440;
    for (const p of this.ps) {
      if (this.kind === 'wisp') {
        // light motes rising out of the pool
        const life = (t * 0.06 * p.sp + p.ph) % 1;
        const x = (bx + bw * (0.2 + 0.6 * p.u) + Math.sin(t * 0.8 + p.ph) * 0.012) * w;
        const y = (by + bh * (1 - life)) * h;
        const a = Math.min(1, life * 4) * (1 - life) * Math.abs(Math.sin(2 * t + p.ph));
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, (0.8 + p.r * 2) * Math.max(0.7, k), 0, 6.283);
        ctx.fill();
      } else if (this.kind === 'pixel') {
        // the logo's pixel squares, drifting like dust in the light
        const v = (p.v - t * 0.012 * p.sp + 10) % 1;
        const x = (bx + bw * p.u + Math.sin(t * 0.5 + p.ph) * 0.01) * w;
        const y = (by + bh * v) * h;
        const s = (2 + p.r * 4) * Math.max(0.7, k);
        const a = 0.25 + 0.5 * Math.abs(Math.sin(t * 0.9 + p.ph));
        ctx.fillStyle = p.c < 0.5 ? `rgba(0,190,235,${a})` : p.c < 0.8 ? `rgba(0,100,245,${a})` : `rgba(133,28,255,${a})`;
        ctx.fillRect(x, y, s, s);
      } else if (this.kind === 'spray') {
        const life = (t * p.sp * 0.8 + p.ph) % 1;
        const x = (bx + bw * (0.55 + (p.r - 0.5) * 0.9 * life + (p.u - 0.5) * 0.3)) * w;
        const y = (by + bh * (p.v * 0.6 + life * life * 0.4)) * h;
        ctx.fillStyle = `rgba(${p.c < 0.5 ? '200,248,255' : '120,215,255'},${(1 - life) * 0.9})`;
        ctx.beginPath();
        ctx.arc(x, y, (0.7 + p.r * 1.8) * Math.max(0.7, k), 0, 6.283);
        ctx.fill();
      } else if (this.kind === 'blink') {
        // server status lights
        const on = Math.sin(t * (2 + p.sp * 5) + p.ph) > 0.55;
        if (!on) continue;
        const x = (bx + bw * p.u) * w;
        const y = (by + bh * p.v) * h;
        const s = 2.2 * Math.max(0.7, k);
        ctx.fillStyle = p.c < 0.7 ? 'rgba(0,216,234,.95)' : 'rgba(150,80,255,.95)';
        ctx.fillRect(x, y, s, s);
      } else if (this.kind === 'shimmer') {
        const a = Math.max(0, Math.sin(t * (1.2 + 2 * p.r) + p.ph)) * 0.85;
        const spread = 0.3 + 0.7 * p.v;
        const x = (bx + bw * (0.5 + (p.u - 0.5) * spread)) * w;
        const y = (by + bh * p.v) * h;
        const len = (12 + p.r * 20) * Math.max(0.7, k);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fillRect(x - len / 2, y, len, 1.4);
      }
    }
  }
}

const falls = [...document.querySelectorAll<HTMLCanvasElement>('canvas.fall')].map((el) => new Fall(el));
const dusts = [...document.querySelectorAll<HTMLCanvasElement>('canvas.dust')].map((el) => new Dust(el));
let resizeT = 0;
const remeasure = () => {
  clearTimeout(resizeT);
  resizeT = window.setTimeout(() => {
    // resizing clears a canvas; with reduced motion there is no loop to repaint it
    falls.forEach((f) => (f.resize(), reduce && f.draw(0)));
    dusts.forEach((d) => (d.resize(), reduce && d.draw(0)));
    setHeight();
  }, 120);
};
addEventListener('resize', remeasure);
// a scene grows with its copy (fonts, line splits, language), and its painting and canvases grow with it
const artRO = new ResizeObserver(remeasure);
document.querySelectorAll('.art').forEach((a) => artRO.observe(a));

const visible = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.bottom > -50 && r.top < innerHeight + 50 && r.width > 0;
};

/* ---------------- Drones and birds ---------------- */
let mx = -1e4,
  my = -1e4;
addEventListener('pointermove', (e) => {
  mx = e.clientX;
  my = e.clientY;
});

type Drone = { el: HTMLElement; art: HTMLElement; ph: number; ox: number; oy: number };
const drones: Drone[] = [...document.querySelectorAll<HTMLElement>('.drone')].map((el) => ({
  el,
  art: el.parentElement as HTMLElement,
  ph: Math.random() * 10,
  ox: 0,
  oy: 0,
}));

type Bird = { el: HTMLElement; art: HTMLElement; y0: number; amp: number; dur: number; off: number; size: number; flap: number };
const birds: Bird[] = [...document.querySelectorAll<HTMLElement>('.bird')].map((el) => {
  const y0 = parseFloat(el.dataset.y0!) / 100;
  const y1 = parseFloat(el.dataset.y1!) / 100;
  return {
    el,
    art: el.parentElement as HTMLElement,
    y0: y0 + Math.random() * (y1 - y0),
    amp: 0.01 + Math.random() * 0.03,
    dur: 10 + Math.random() * 8,
    off: Math.random(),
    size: 0.014 + Math.random() * 0.014,
    flap: 7 + Math.random() * 4,
  };
});

/* ---------------- Hero ---------------- */
const hero = document.querySelector<HTMLElement>('.hero');
const heroArt = hero?.querySelector<HTMLElement>('.art');
const heroCopy = hero?.querySelector<HTMLElement>('.hero-copy');
const heroTitle = hero?.querySelector<HTMLElement>('h1');

// section copy drifts slightly faster than its painting: depth without moving the art
const copies = [...document.querySelectorAll<HTMLElement>('.scene .copy')].map((el) => ({ el, scene: el.closest('.scene') as HTMLElement }));

const nav = document.querySelector<HTMLElement>('.nav');
const navState = (y: number) => nav?.classList.toggle('scrolled', y > (hero?.offsetHeight ?? 600) * 0.55);
if (reduce) addEventListener('scroll', () => navState(scrollY), { passive: true });

/* ---------------- Lamp ---------------- */
const lamp = document.querySelector<HTMLElement>('.lamp')!;
let lx = innerWidth / 2,
  ly = innerHeight / 2;

/* ---------------- Frame loop ---------------- */
const t0 = performance.now();
let last = t0;
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = reduce ? 0 : (now - t0) / 1000;

  const target = scrollY;
  if (smooth) {
    cur += (target - cur) * (1 - Math.exp(-7.5 * dt));
    if (Math.abs(target - cur) < 0.05) cur = target;
    scroller.style.transform = `translate3d(0,${-cur}px,0)`;
  } else cur = target;
  navState(cur);

  if (hero && heroArt && heroCopy && heroTitle && !reduce) {
    const hh = hero.offsetHeight;
    if (cur < hh * 1.2) {
      heroArt.style.translate = `-50% ${cur * 0.32}px`;
      heroCopy.style.translate = `0 ${cur * 0.55}px`;
      const hp = Math.min(1, Math.max(0, cur / hh));
      heroTitle.style.setProperty('--lsx', `${(hp * 0.18).toFixed(4)}em`);
    }
  }

  for (const f of falls) if (visible(f.el)) f.draw(t);
  for (const d of dusts) if (visible(d.el)) d.draw(t);

  if (!reduce) {
    for (const d of drones) {
      if (!visible(d.art)) continue;
      const aw = d.art.offsetWidth,
        ah = d.art.offsetHeight;
      const wx = Math.sin(0.35 * t + d.ph) * 0.012 * aw;
      const wy = Math.sin(0.9 * t + d.ph) * 0.014 * ah;
      const r = d.el.getBoundingClientRect();
      const cx = r.left + r.width / 2 - d.ox,
        cy = r.top + r.height / 2 - d.oy;
      let px = 0,
        py = 0;
      const dx = cx - mx,
        dy = cy - my,
        dist = Math.hypot(dx, dy);
      if (dist < 260 && dist > 0.1) {
        const f = (1 - dist / 260) ** 1.5 * 90;
        px = (dx / dist) * f;
        py = (dy / dist) * f;
      }
      const k = 1 - Math.exp(-3 * dt);
      d.ox += (wx + px - d.ox) * k;
      d.oy += (wy + py - d.oy) * k;
      const rot = Math.sin(0.7 * t + d.ph) * 4 + d.ox * 0.04;
      d.el.style.transform = `translate3d(${d.ox}px,${d.oy}px,0) rotate(${rot}deg)`;
    }
    for (const b of birds) {
      if (!visible(b.art)) continue;
      const aw = b.art.offsetWidth,
        ah = b.art.offsetHeight;
      const p = (t / b.dur + b.off) % 1;
      const x = (-0.08 + 1.16 * p) * aw;
      const y = (b.y0 + Math.sin(p * 9 + b.off * 6) * b.amp) * ah;
      const s = b.size * aw;
      b.el.style.width = `${s}px`;
      b.el.style.transform = `translate3d(${x}px,${y}px,0)`;
      b.el.classList.toggle('down', Math.floor(t * b.flap + b.off * 10) % 2 === 1);
    }
    const depth = innerWidth < 768 ? 0.03 : 0.07;
    for (const c of copies) {
      const r = c.scene.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) continue;
      const p = r.top + r.height / 2 - innerHeight / 2;
      c.el.style.transform = `translate3d(0,${(p * depth).toFixed(1)}px,0)`;
    }
    if (fine) {
      const k = 1 - Math.exp(-10 * dt);
      lx += (mx - lx) * k;
      ly += (my - ly) * k;
      lamp.style.transform = `translate3d(${lx}px,${ly}px,0)`;
    }
  }

  if (!reduce) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// re-measure once everything is laid out; with reduced motion this is the single still frame
const settle = () => {
  falls.forEach((f) => (f.resize(), reduce && f.draw(0)));
  dusts.forEach((d) => (d.resize(), reduce && d.draw(0)));
  setHeight();
};
if (document.readyState === 'complete') settle();
else addEventListener('load', settle);

/* ---------------- Line splitting ---------------- */
// Each [data-split] element is rebuilt as one masked block per rendered line, so copy reveals line by line.
// Done after fonts load (line breaks depend on the face) and again when the width changes.
const EASE_DISPLAY = 'cubic-bezier(.16,1,.3,1)'; // headings: long, weighted settle
const EASE_TEXT = 'cubic-bezier(.22,1,.36,1)'; // running text: quicker
const splitEls = [...document.querySelectorAll<HTMLElement>('[data-split]')];

function splitLines(el: HTMLElement) {
  const text = (el.dataset.text ??= (el.textContent || '').replace(/\s+/g, ' ').trim());
  // leading words marked .acc in the markup keep their accent colour across splits
  el.dataset.accent ??= String((el.querySelector('.acc')?.textContent || '').trim().split(/\s+/).filter(Boolean).length);
  const accent = parseInt(el.dataset.accent, 10);
  const words = text.split(' ');
  el.textContent = '';
  const spans = words.map((w, i) => {
    const s = document.createElement('span');
    s.textContent = w;
    el.append(s);
    if (i < words.length - 1) el.append(' ');
    return s;
  });
  const lines: string[][] = [];
  let top = Number.NaN;
  for (const s of spans) {
    if (!(Math.abs(s.offsetTop - top) <= 2)) {
      lines.push([]);
      top = s.offsetTop;
    }
    lines[lines.length - 1].push(s.textContent!);
  }
  el.textContent = '';
  let w = 0;
  lines.forEach((l, i) => {
    const ln = document.createElement('span');
    ln.className = 'ln';
    const inner = document.createElement('span');
    l.forEach((word, j) => {
      const sep = j < l.length - 1 || i < lines.length - 1 ? ' ' : '';
      if (w < accent) {
        const a = document.createElement('span');
        a.className = 'acc';
        a.textContent = word;
        inner.append(a, sep);
      } else inner.append(word + sep);
      w++;
    });
    ln.append(inner);
    el.append(ln);
  });
}

function revealLines(scope: Element, base: number) {
  let i = 0;
  scope.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const head = el.tagName === 'H2';
    el.querySelectorAll<HTMLElement>('.ln > span').forEach((span) => {
      span.animate(
        head ? [{ transform: 'translateY(115%) rotate(3deg)' }, { transform: 'none' }] : [{ transform: 'translateY(108%)' }, { transform: 'none' }],
        { duration: head ? 1300 : 900, delay: base + i * 70, easing: head ? EASE_DISPLAY : EASE_TEXT, fill: 'backwards' },
      );
      i++;
    });
  });
  return i;
}

const revealCtas = (el: Element, delay: number) =>
  el.animate(
    [
      // zero-height start: a negative bottom inset here would leak the buttons' shadow as a thin line
      { clipPath: 'inset(100% -10% 0% -10%)', transform: 'translateY(18px)' },
      { clipPath: 'inset(-20% -10% -40% -10%)', transform: 'none' },
    ],
    { duration: 700, delay, easing: EASE, fill: 'backwards' },
  );

function reveal(block: Element) {
  block.classList.remove('pending');
  const n = revealLines(block, 0);
  block.querySelectorAll('.rule').forEach((r) =>
    r.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 1200, delay: 180, easing: EASE_DISPLAY, fill: 'backwards' }),
  );
  block.querySelectorAll('.ctas').forEach((c) => revealCtas(c, 120 + Math.min(n, 6) * 70));
}

/* ---------------- Intro and reveals ---------------- */
async function intro() {
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]);
  splitEls.forEach(splitLines);
  root.classList.remove('intro');

  // the hero is usable (actions in place) at about 1.3 s
  document.querySelectorAll<HTMLElement>('.hero-copy .ch').forEach((el, i) =>
    el.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 1100, delay: 120 + i * 45, easing: EASE_DISPLAY, fill: 'backwards' }),
  );
  const sub = document.querySelector<HTMLElement>('.hero-copy .sub');
  sub?.animate(
    [
      { letterSpacing: '1.1em', transform: 'translateY(14px)', clipPath: 'inset(0 50% 0 50%)' },
      { letterSpacing: getComputedStyle(sub).letterSpacing, transform: 'none', clipPath: 'inset(0 0 0 0)' },
    ],
    { duration: 1300, delay: 520, easing: EASE_DISPLAY, fill: 'backwards' },
  );
  const heroCopyEl = document.querySelector('.hero-copy');
  if (heroCopyEl) revealLines(heroCopyEl, 640);
  document.querySelectorAll('.hero-copy .ctas').forEach((c) => revealCtas(c, 820));
  heroArt?.animate([{ transform: 'scale(1.07)' }, { transform: 'scale(1)' }], { duration: 2400, easing: EASE_DISPLAY });
  document.querySelector('.nav')?.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: 900, delay: 300, easing: EASE_DISPLAY, fill: 'backwards' });

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        reveal(e.target);
      }
    },
    { rootMargin: '0px 0px -20% 0px' },
  );
  document.querySelectorAll('.copy').forEach((el) => {
    // lines wait below their masks until the block is reached (content stays visible without JS)
    el.classList.add('pending');
    io.observe(el);
  });

  // line breaks change with width: rebuild (height-only resizes, like a phone's URL bar, are ignored)
  let lastW = innerWidth;
  let t = 0;
  addEventListener('resize', () => {
    if (innerWidth === lastW) return;
    lastW = innerWidth;
    clearTimeout(t);
    t = window.setTimeout(() => splitEls.forEach(splitLines), 150);
  });
}
if (!reduce) intro();
