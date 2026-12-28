import React from 'react';
import Intro from './sections/Intro.jsx';
import EggRain from './sections/EggRain.jsx';
import OrderDialog from './sections/OrderDialog.jsx';
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import What from './sections/What.jsx';
import Menu from './sections/Menu.jsx';
import About from './sections/About.jsx';
import Visit from './sections/Visit.jsx';
import Footer from './sections/Footer.jsx';

export default class App extends React.Component {
state = { tab: 'waffles', gone: {}, batch: null, poked: '', sound: true, note: 'Tap a character to hear it.' };
tabKeys = (ev) => {
  const list = ['waffles', 'snacks', 'tea', 'ice'], at = list.indexOf(this.state.tab);
  const to = { ArrowRight: (at + 1) % 4, ArrowLeft: (at + 3) % 4, Home: 0, End: 3 }[ev.key];
  if (to === undefined) return;
  ev.preventDefault(); this.setState({ tab: list[to] });
  const el = ev.currentTarget.parentElement.children[to]; if (el) el.focus();
};
root = (el) => { this.el = el; };
look = (ev) => {
  if (!this.el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const X = ev.clientX, Y = ev.clientY;
  cancelAnimationFrame(this.raf);
  this.raf = requestAnimationFrame(() => {
    const H = window.innerHeight;
    this.el.querySelectorAll('.pupil').forEach((p) => {
      const b = p.parentNode.parentNode.getBoundingClientRect();
      if (b.bottom < -50 || b.top > H + 50) return;
      const vx = X - (b.left + b.width / 2), vy = Y - (b.top + b.height / 2);
      const d = Math.hypot(vx, vy) || 1, k = Math.min(1, d / 120), r = parseFloat(p.dataset.r);
      p.setAttribute('transform', 'translate(' + ((vx / d) * k * r - (this.side(p) * r)).toFixed(1) + ' ' + ((vy / d) * k * r * 0.7).toFixed(1) + ')');
    });
  });
};
side = (p) => {
  if (p.dataset.side) return Number(p.dataset.side);
  const c = p.parentNode.previousElementSibling && p.parentNode.previousElementSibling.querySelector('circle');
  const s = c && p.cx.baseVal.value < c.cx.baseVal.value ? -1 : 1;
  p.dataset.side = String(s); return s;
};
signRef = (el) => { this.sign = el; };
calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
hang = (y, x) => { this.sy = y; if (this.sign) this.sign.style.transform = 'translateY(' + y.toFixed(1) + 'px) rotate(' + Math.max(-7, Math.min(7, -(x || 0) * 0.05)).toFixed(2) + 'deg)'; };
grab = (ev) => {
  if (ev.button > 0) return;
  cancelAnimationFrame(this.sp); clearTimeout(this.pullT);
  this.drag = { x: ev.clientX, y: ev.clientY, moved: false };
  try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (e) {}
};
tug = (ev) => {
  const g = this.drag; if (!g) return;
  const dx = ev.clientX - g.x, dy = ev.clientY - g.y;
  if (Math.hypot(dx, dy) > 5) g.moved = true;
  this.hang(dy > 0 ? 190 * (1 - Math.exp(-dy / 190)) : Math.max(-10, dy * 0.15), dx);
};
letGo = () => {
  const g = this.drag; this.drag = null; if (!g || !g.moved) return;
  this.dragged = true; setTimeout(() => { this.dragged = false; }, 60);
  if (this.sy > 64) this.batch();
  this.spring();
};
pullSign = () => {
  if (this.dragged) return;
  if (this.calm()) { this.batch(); return; }
  cancelAnimationFrame(this.sp);
  const t0 = performance.now();
  const step = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 240)); this.hang(110 * k * (2 - k), 0); if (k < 1) this.sp = requestAnimationFrame(step); else { this.batch(); this.spring(); } };
  this.sp = requestAnimationFrame(step);
};
spring = () => {
  cancelAnimationFrame(this.sp);
  if (this.calm()) { this.hang(0, 0); return; }
  let y = this.sy || 0, v = 0, last = performance.now();
  const step = (t) => {
    let dt = Math.min(0.032, Math.max(0, (t - last) / 1000)); last = t;
    for (let i = 0; i < 4; i++) { v += (-260 * y - 11 * v) * dt / 4; y += v * dt / 4; }
    this.hang(Math.max(-16, y), 0);
    if (Math.abs(y) > 0.3 || Math.abs(v) > 4) this.sp = requestAnimationFrame(step); else this.hang(0, 0);
  };
  this.sp = requestAnimationFrame(step);
};
batch = () => {
  if (this.state.batch) return;
  const calm = this.calm(), small = window.innerWidth < 600, N = calm ? 0 : small ? 14 : 26, drops = [];
  for (let i = 0; i < N; i++) {
    const back = i % 2 === 1, w = (84 + Math.random() * 62) * (small ? 0.72 : 1), delay = Math.random() * 0.75, face = i % 3 === 0;
    drops.push({ face, plain: !face,
      css: { color: ['#FFCB52', '#F7BDB2', '#FFF7EC'][i * 2 % 3 === 0 ? 0 : i % 4 < 2 ? 1 : 2], position: 'absolute', left: 'calc(' + ((i + 0.5) / N * 104 - 2 + Math.random() * 3).toFixed(1) + '% - ' + (w / 2).toFixed(0) + 'px)', top: back ? '-' + (50 + Math.random() * 50).toFixed(0) + 'px' : '8px', width: w.toFixed(0) + 'px', zIndex: back ? 1 : 2, animation: 'eggfall 1.9s linear ' + delay.toFixed(2) + 's both' },
      spin: { animation: (i % 4 < 2 ? 'spinl' : 'spinr') + ' 1.7s cubic-bezier(.2,.6,.4,1) ' + delay.toFixed(2) + 's both' } });
  }
  const puns = ['Egg-cellent pull!', 'You cracked it!', 'Eggs-tra, eggs-tra!', 'You’re waffle-y strong!'];
  this.punAt = ((this.punAt ?? -1) + 1) % puns.length;
  this.setState({ batch: { drops, calm, pun: puns[this.punAt] } }); [523, 659, 784, 1047].forEach((f, n) => this.note(f, f, n * 0.09, 0.22, 0.1));
  clearTimeout(this.batchT); this.batchT = setTimeout(() => this.setState({ batch: null }), 4600);
};
componentWillUnmount() { clearInterval(this.setT); window.removeEventListener('resize', this.settling); document.removeEventListener('pointerdown', this.navOut); document.removeEventListener('focusin', this.navOut); if (this.intro) this.intro.removeEventListener('animationstart', this.settling); this.cues = []; this.release(); if (this.io) this.io.disconnect(); clearTimeout(this.batchT); clearTimeout(this.pokeT); cancelAnimationFrame(this.tf); cancelAnimationFrame(this.sp); cancelAnimationFrame(this.raf); }
// ---- sound: tiny synth crackles, only ever after a tap
audio = () => {
  if (!this.state.sound) return null;
  try { this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)(); if (this.ac.state === 'suspended') this.ac.resume(); return this.ac; } catch (e) { return null; }
};
crackle = (len, freq, vol) => {
  const ac = this.audio(); if (!ac) return;
  const n = Math.floor(ac.sampleRate * len), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
  let g = 0;
  for (let i = 0; i < n; i++) { if (Math.random() < 0.012) g = 0.5 + Math.random() * 0.5; g *= 0.985; d[i] = (Math.random() * 2 - 1) * g * (1 - i / n); }
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8; a.gain.value = vol;
  src.connect(f); f.connect(a); a.connect(ac.destination); src.start();
};
note = (f0, f1, at, len, vol) => {
  const ac = this.audio(); if (!ac) return;
  const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + at;
  o.type = 'triangle'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + len);
  a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(vol, t + 0.03); a.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
};
buzz = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
// ---- order to go
openOrder = (ev) => { this.closeNav(); this.opener = ev.currentTarget; this.setState({ ordering: true }); setTimeout(() => { const a = this.el && this.el.querySelector('.ordercard a'); if (a) a.focus({ preventScroll: true }); }, 60); };
navRef = (el) => { this.nav = el; };
toggleNav = () => { this.setState((s) => ({ nav: !s.nav })); };
closeNav = () => { if (this.state.nav) this.setState({ nav: false }); };
navKeys = (ev) => { if (ev.key === 'Escape' && this.state.nav) { this.closeNav(); const b = this.nav && this.nav.querySelector('.navbtn'); if (b) b.focus(); } };
navOut = (ev) => { if (this.state.nav && this.nav && !ev.composedPath().includes(this.nav)) this.closeNav(); };
closeOrder = () => { this.setState({ ordering: false }); if (this.opener) this.opener.focus({ preventScroll: true }); };
stay = (ev) => ev.stopPropagation();
orderKeys = (ev) => {
  if (ev.key === 'Escape') { this.closeOrder(); return; }
  if (ev.key !== 'Tab') return;
  const f = [...this.el.querySelectorAll('.ordercard a, .ordercard button')], a = document.activeElement;
  if (ev.shiftKey && a === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); } else if (!ev.shiftKey && a === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
};
// ---- say it
canto = () => {
  const vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  return vs.find((v) => /^(zh[-_]hk|yue)/i.test(v.lang)) || vs.find((v) => /cantonese|hong kong/i.test(v.name));
};
sayIt = (i) => {
  const T = [['雞', 'gai', 300, 300], ['蛋', 'daan', 190, 290], ['仔', 'jai', 190, 290]], pick = i < 0 ? [0, 1, 2] : [i];
  const el = this.el && this.el.querySelectorAll('.saychar');
  if (el && !this.calm()) pick.forEach((k, n) => el[k].animate([{ transform: 'none' }, { transform: 'scale(1.12,.86) translateY(6%)', offset: 0.2 }, { transform: 'scale(.94,1.1) translateY(-9%)', offset: 0.5 }, { transform: 'none' }], { duration: 480, delay: n * 330, easing: 'ease-out' }));
  const word = pick.map((k) => T[k][0]).join(''), rom = pick.map((k) => T[k][1]).join(' ');
  if (!this.state.sound) { this.setState({ note: rom + '. Turn sound on to hear it.' }); return; }
  const v = this.canto();
  if (v) {
    const u = new SpeechSynthesisUtterance(word); u.voice = v; u.lang = v.lang; u.rate = i < 0 ? 0.75 : 0.7;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); this.setState({ note: rom + '. Your turn!' });
  } else {
    pick.forEach((k, n) => this.note(T[k][2], T[k][3], n * 0.36, 0.34, 0.16));
    this.setState({ note: rom + '. This device has no Cantonese voice, so here’s the tune of it.' });
  }
};
componentDidMount() {
  try { window.speechSynthesis && window.speechSynthesis.getVoices(); } catch (e) {}
  // the frame can get its real height after the page mounts, so keep looking for a moment and on resize
  this.settling(); window.addEventListener('resize', this.settling); document.addEventListener('pointerdown', this.navOut); document.addEventListener('focusin', this.navOut);
  this.intro = this.el && this.el.querySelector('#intro'); if (this.intro) this.intro.addEventListener('animationstart', this.settling);
}
settling = () => {
  let n = 0; clearInterval(this.setT); this.arm();
  this.setT = setInterval(() => { this.arm(); if (++n > 80) clearInterval(this.setT); }, 60);
};
arm = () => {
  if (!this.el || !this.scroller()) return;
  if (!this.staged) { this.staged = true; this.setStage(); }
  if (!this.held) this.hold();
};
// ---- while the intro plays the page stays put
scroller = () => {
  let n = this.el;
  while (n) {
    if (n.nodeType === 1 && n !== document.body && n !== document.documentElement && /auto|scroll/.test(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight + 4) return n;
    n = n.parentNode || n.host;
  }
  const d = document.scrollingElement || document.documentElement;
  return d.scrollHeight > window.innerHeight + 4 ? d : null;
};
stop = (ev) => { if (ev.cancelable) ev.preventDefault(); };
hold = () => {
  const n = this.el && this.el.querySelector('#intro'), a = n && n.getAnimations()[0];
  if (!a || a.playState !== 'running') { this.release(); return; }
  clearTimeout(this.holdT);
  if (!this.held) {
    const box = this.scroller();
    this.held = { n, box };
    [...n.parentNode.children].forEach((k) => { if (k !== n) k.inert = true; });
    n.addEventListener('wheel', this.stop, { passive: false }); n.addEventListener('touchmove', this.stop, { passive: false });
    if (box) {
      const w = box.clientWidth; this.held.was = [box.style.overflow, box.style.paddingRight];
      box.style.overflow = 'hidden';
      if (box.clientWidth > w) box.style.paddingRight = box.clientWidth - w + 'px';
    }
  }
  a.finished.then(this.release, () => {});
  this.holdT = setTimeout(this.release, 6000);
};
release = () => {
  clearTimeout(this.holdT);
  if (this.held) {
    const { n, box, was } = this.held; this.held = null;
    [...n.parentNode.children].forEach((k) => { k.inert = false; });
    n.removeEventListener('wheel', this.stop); n.removeEventListener('touchmove', this.stop);
    if (box) { box.style.overflow = was[0]; box.style.paddingRight = was[1]; }
  }
  this.watch();
};
// ---- sections hop in as they are scrolled to
setStage = () => {
  this.cues = [];
  if (!this.el || this.calm() || !window.IntersectionObserver || !this.el.animate || !this.scroller()) return;
  const B = 'cubic-bezier(.25,1.45,.45,1)', S = 'cubic-bezier(.2,.8,.3,1)';
  const K = {
    rise: [[{ opacity: 0, transform: 'translateY(56px)' }, { opacity: 1, transform: 'none' }], 620, S],
    title: [[{ opacity: 0, transform: 'translateY(70px) rotate(-5deg) scale(.86)' }, { opacity: 1, transform: 'none' }], 720, B],
    pop: [[{ opacity: 0, transform: 'scale(.3) rotate(-12deg)' }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: 'none' }], 620, B],
    pop2: [[{ opacity: 0, transform: 'scale(.3) rotate(12deg)' }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: 'none' }], 620, B],
    grow: [[{ transform: 'scaleY(0)' }, { transform: 'scale(.95,1.07)', offset: 0.55 }, { transform: 'scale(1.03,.97)', offset: 0.78 }, { transform: 'none' }], 820, 'ease-out'],
    puff: [[{ transform: 'scale(.12)' }, { transform: 'none' }], 620, B]
  };
  const intro = this.anims()[0], playing = intro && intro.playState === 'running';
  const add = (trigger, sel, kind, gap, wait) => {
    const t = this.el.querySelector(trigger); if (!t || (!playing && t.getBoundingClientRect().top < window.innerHeight)) return;
    const list = [...this.el.querySelectorAll(sel)], runs = list.map((n, i) => {
      const k = K[kind === 'pop' && i % 2 ? 'pop2' : kind];
      if (kind === 'grow') n.style.transformOrigin = '50% 100%';
      const a = n.animate(k[0], { duration: k[1], easing: k[2], fill: 'backwards', delay: (wait || 0) + (typeof gap === 'function' ? gap(i) : i * gap) });
      a.pause(); return a;
    });
    this.cues.push({ t, runs });
  };
  const text = (id) => {
    add(id + ' h2', id + ' h2', 'title', 0);
  };
  ['#what', '#menu', '#about', '#visit'].forEach(text);
  add('#what h2', '#what h2 ~ *', 'rise', 90, 140);
  add('#saywords', '#saywords > *', 'pop', 130);
  add('.mtabs', '.mtab', 'pop', 80);
  add('.mpanels', '.mpanels', 'rise', 0, 120);
  add('#about h2', '#about h2 ~ p', 'rise', 100, 140);
  this.el.querySelectorAll('.castcard').forEach((n, i) => add('.castcard:nth-child(' + (i + 1) + ')', '.castcard:nth-child(' + (i + 1) + ')', 'pop', 0, i % 2 * 130));
  add('.shopart', '.shopart > svg', 'grow', 0);
  this.el.querySelectorAll('.shopinfo').forEach((n, i) => add('.shopinfo:nth-child(' + (i + 1) + ')', '.shopinfo:nth-child(' + (i + 1) + ')', 'rise', 0, 120 + i * 110));
  add('footer h2', 'footer h2', 'title', 0);
  add('footer h2', 'footer h2 ~ *', 'rise', 90, 140);
  add('.waffle', '.egg', 'puff', (i) => Math.abs([[0.69, 2.46, 6.94, 24.65], [8.33, 2.46, 6.94, 24.65], [15.97, 2.46, 6.94, 24.65], [23.61, 2.46, 6.94, 24.65], [31.25, 2.46, 6.94, 24.65], [38.89, 2.46, 6.94, 24.65], [46.53, 2.46, 6.94, 24.65], [54.17, 2.46, 6.94, 24.65], [61.81, 2.46, 6.94, 24.65], [69.44, 2.46, 6.94, 24.65], [77.08, 2.46, 6.94, 24.65], [84.72, 2.46, 6.94, 24.65], [92.36, 2.46, 6.94, 24.65], [4.51, 25.94, 6.94, 24.65], [12.15, 25.94, 6.94, 24.65], [19.79, 25.94, 6.94, 24.65], [27.43, 25.94, 6.94, 24.65], [35.07, 25.94, 6.94, 24.65], [42.71, 25.94, 6.94, 24.65], [50.35, 25.94, 6.94, 24.65], [57.99, 25.94, 6.94, 24.65], [65.63, 25.94, 6.94, 24.65], [73.26, 25.94, 6.94, 24.65], [80.9, 25.94, 6.94, 24.65], [88.54, 25.94, 6.94, 24.65], [0.69, 49.42, 6.94, 24.65], [8.33, 49.42, 6.94, 24.65], [15.97, 49.42, 6.94, 24.65], [23.61, 49.42, 6.94, 24.65], [31.25, 49.42, 6.94, 24.65], [38.89, 49.42, 6.94, 24.65], [46.53, 49.42, 6.94, 24.65], [54.17, 49.42, 6.94, 24.65], [61.81, 49.42, 6.94, 24.65], [69.44, 49.42, 6.94, 24.65], [77.08, 49.42, 6.94, 24.65], [84.72, 49.42, 6.94, 24.65], [92.36, 49.42, 6.94, 24.65], [4.51, 72.89, 6.94, 24.65], [12.15, 72.89, 6.94, 24.65], [19.79, 72.89, 6.94, 24.65], [27.43, 72.89, 6.94, 24.65], [35.07, 72.89, 6.94, 24.65], [42.71, 72.89, 6.94, 24.65], [50.35, 72.89, 6.94, 24.65], [57.99, 72.89, 6.94, 24.65], [65.63, 72.89, 6.94, 24.65], [73.26, 72.89, 6.94, 24.65], [80.9, 72.89, 6.94, 24.65], [88.54, 72.89, 6.94, 24.65]][i][0] - 46) * 7 + [[0.69, 2.46, 6.94, 24.65], [8.33, 2.46, 6.94, 24.65], [15.97, 2.46, 6.94, 24.65], [23.61, 2.46, 6.94, 24.65], [31.25, 2.46, 6.94, 24.65], [38.89, 2.46, 6.94, 24.65], [46.53, 2.46, 6.94, 24.65], [54.17, 2.46, 6.94, 24.65], [61.81, 2.46, 6.94, 24.65], [69.44, 2.46, 6.94, 24.65], [77.08, 2.46, 6.94, 24.65], [84.72, 2.46, 6.94, 24.65], [92.36, 2.46, 6.94, 24.65], [4.51, 25.94, 6.94, 24.65], [12.15, 25.94, 6.94, 24.65], [19.79, 25.94, 6.94, 24.65], [27.43, 25.94, 6.94, 24.65], [35.07, 25.94, 6.94, 24.65], [42.71, 25.94, 6.94, 24.65], [50.35, 25.94, 6.94, 24.65], [57.99, 25.94, 6.94, 24.65], [65.63, 25.94, 6.94, 24.65], [73.26, 25.94, 6.94, 24.65], [80.9, 25.94, 6.94, 24.65], [88.54, 25.94, 6.94, 24.65], [0.69, 49.42, 6.94, 24.65], [8.33, 49.42, 6.94, 24.65], [15.97, 49.42, 6.94, 24.65], [23.61, 49.42, 6.94, 24.65], [31.25, 49.42, 6.94, 24.65], [38.89, 49.42, 6.94, 24.65], [46.53, 49.42, 6.94, 24.65], [54.17, 49.42, 6.94, 24.65], [61.81, 49.42, 6.94, 24.65], [69.44, 49.42, 6.94, 24.65], [77.08, 49.42, 6.94, 24.65], [84.72, 49.42, 6.94, 24.65], [92.36, 49.42, 6.94, 24.65], [4.51, 72.89, 6.94, 24.65], [12.15, 72.89, 6.94, 24.65], [19.79, 72.89, 6.94, 24.65], [27.43, 72.89, 6.94, 24.65], [35.07, 72.89, 6.94, 24.65], [42.71, 72.89, 6.94, 24.65], [50.35, 72.89, 6.94, 24.65], [57.99, 72.89, 6.94, 24.65], [65.63, 72.89, 6.94, 24.65], [73.26, 72.89, 6.94, 24.65], [80.9, 72.89, 6.94, 24.65], [88.54, 72.89, 6.94, 24.65]][i][1] * 3);
};
watch = () => {
  if (this.io || !this.cues || !this.cues.length) return;
  this.io = new IntersectionObserver((seen) => seen.forEach((e) => {
    if (!e.isIntersecting) return;
    this.io.unobserve(e.target);
    this.cues.filter((c) => c.t === e.target).forEach((c) => c.runs.forEach((a) => a.play()));
  }), { rootMargin: '0px 0px -10% 0px' });
  new Set(this.cues.map((c) => c.t)).forEach((t) => this.io.observe(t));
};
// ---- pokes
poke = (k, ev) => {
  const g = ev.currentTarget.querySelector(':scope > svg');
  const hop = [{ transform: 'none' }, { transform: 'scale(1.1,.86)', offset: 0.18 }, { transform: 'translateY(-11%) scale(.95,1.07)', offset: 0.48 }, { transform: 'translateY(0) scale(1.07,.91)', offset: 0.78 }, { transform: 'none' }];
  const K = {
    hero: [{ transform: 'none' }, { transform: 'rotate(-4deg)', offset: 0.25 }, { transform: 'rotate(6deg) scale(1.03)', offset: 0.55 }, { transform: 'none' }], egg: hop,
    boba: [{ transform: 'none' }, { transform: 'scale(.86,1.1)', offset: 0.35 }, { transform: 'scale(.82,1.13)', offset: 0.6 }, { transform: 'scale(1.1,.92)', offset: 0.8 }, { transform: 'none' }],
    fish: [{ transform: 'none' }, { transform: 'translateY(-13%)', offset: 0.22 }, { transform: 'scale(1.08,.9)', offset: 0.42 }, { transform: 'translateY(-7%)', offset: 0.6 }, { transform: 'scale(1.04,.95)', offset: 0.76 }, { transform: 'translateY(-3%)', offset: 0.88 }, { transform: 'none' }],
    waffle: [{ transform: 'none' }, { transform: 'scale(1.12,1.02) rotate(-3deg)', offset: 0.3 }, { transform: 'scale(1.12,1.02) rotate(3deg)', offset: 0.6 }, { transform: 'none' }]
  };
  if (g && !this.calm()) g.animate(K[k], { duration: k === 'fish' ? 900 : 620, easing: 'ease-in-out' });
  const N = { hero: [[420, 640]], egg: [[380, 620]], boba: [[260, 900]], fish: [[300, 520], [340, 560], [380, 600]], waffle: [[330, 330], [415, 415], [495, 495]] };
  N[k].forEach((q, n) => this.note(q[0], q[1], n * (k === 'fish' ? 0.24 : 0.07), 0.2, 0.1));
  this.setState({ poked: k }); clearTimeout(this.pokeT); this.pokeT = setTimeout(() => this.setState({ poked: '' }), 1700);
};
// ---- tearing a piece off: crisp first, then stretchy, then it snaps
waffleRef = (el) => { this.waf = el; };
geo = (i) => {
  const W = this.waf, w = W.clientWidth, h = W.clientHeight, e = [[0.69, 2.46, 6.94, 24.65], [8.33, 2.46, 6.94, 24.65], [15.97, 2.46, 6.94, 24.65], [23.61, 2.46, 6.94, 24.65], [31.25, 2.46, 6.94, 24.65], [38.89, 2.46, 6.94, 24.65], [46.53, 2.46, 6.94, 24.65], [54.17, 2.46, 6.94, 24.65], [61.81, 2.46, 6.94, 24.65], [69.44, 2.46, 6.94, 24.65], [77.08, 2.46, 6.94, 24.65], [84.72, 2.46, 6.94, 24.65], [92.36, 2.46, 6.94, 24.65], [4.51, 25.94, 6.94, 24.65], [12.15, 25.94, 6.94, 24.65], [19.79, 25.94, 6.94, 24.65], [27.43, 25.94, 6.94, 24.65], [35.07, 25.94, 6.94, 24.65], [42.71, 25.94, 6.94, 24.65], [50.35, 25.94, 6.94, 24.65], [57.99, 25.94, 6.94, 24.65], [65.63, 25.94, 6.94, 24.65], [73.26, 25.94, 6.94, 24.65], [80.9, 25.94, 6.94, 24.65], [88.54, 25.94, 6.94, 24.65], [0.69, 49.42, 6.94, 24.65], [8.33, 49.42, 6.94, 24.65], [15.97, 49.42, 6.94, 24.65], [23.61, 49.42, 6.94, 24.65], [31.25, 49.42, 6.94, 24.65], [38.89, 49.42, 6.94, 24.65], [46.53, 49.42, 6.94, 24.65], [54.17, 49.42, 6.94, 24.65], [61.81, 49.42, 6.94, 24.65], [69.44, 49.42, 6.94, 24.65], [77.08, 49.42, 6.94, 24.65], [84.72, 49.42, 6.94, 24.65], [92.36, 49.42, 6.94, 24.65], [4.51, 72.89, 6.94, 24.65], [12.15, 72.89, 6.94, 24.65], [19.79, 72.89, 6.94, 24.65], [27.43, 72.89, 6.94, 24.65], [35.07, 72.89, 6.94, 24.65], [42.71, 72.89, 6.94, 24.65], [50.35, 72.89, 6.94, 24.65], [57.99, 72.89, 6.94, 24.65], [65.63, 72.89, 6.94, 24.65], [73.26, 72.89, 6.94, 24.65], [80.9, 72.89, 6.94, 24.65], [88.54, 72.89, 6.94, 24.65]][i];
  return { cx: (e[0] + e[2] / 2) / 100 * w, cy: (e[1] + e[3] / 2) / 100 * h, R: e[2] / 200 * w, dx: w, dy: h };
};
eggEls = () => this.waf ? this.waf.querySelectorAll('.egg') : [];
begin = (i, auto) => {
  if (this.tr || this.state.gone[i]) return null;
  const el = this.eggEls()[i], g = this.geo(i);
  const nb = [];
  this.eggEls().forEach((n, k) => { if (k === i || this.state.gone[k]) return; const q = this.geo(k), d = Math.hypot(q.cx - g.cx, q.cy - g.cy); if (d < g.R * 2.75) nb.push([n, 1 - (d - g.R * 2) / (g.R * 2)]); });
  el.style.zIndex = 5; el.style.cursor = 'grabbing';
  this.tr = { i, el, g, nb, auto, tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, held: true, cracked: false, snapped: false, stub: 0, moved: false };
  cancelAnimationFrame(this.tf); this.last = performance.now(); this.tf = requestAnimationFrame(this.dough);
  return this.tr;
};
eggDown = (i, ev) => {
  if (ev.button > 0) return;
  const t = this.begin(i, false); if (!t) return;
  t.px = ev.clientX; t.py = ev.clientY;
  try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (e) {}
};
eggMove = (ev) => {
  const t = this.tr; if (!t || !t.held || t.auto) return;
  t.tx = ev.clientX - t.px; t.ty = ev.clientY - t.py;
  if (Math.hypot(t.tx, t.ty) > 6) t.moved = true;
};
eggUp = () => {
  const t = this.tr; if (!t || t.auto || !t.held) return;
  t.held = false; this.skipTap = t.moved; setTimeout(() => { this.skipTap = false; }, 60);
  if (t.snapped) this.eat(t);
};
// arrows walk between pieces that are still there and on screen
eggNext = (i, dx, dy) => {
  const E = [...this.eggEls()], c = (n) => { const q = n.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, o = c(E[i]);
  let best = -1, min = 1e9;
  E.forEach((n, k) => {
    if (k === i || this.state.gone[k]) return;
    const p = c(n), x = p[0] - o[0], y = p[1] - o[1];
    if (p[0] < 8 || p[0] > window.innerWidth - 8) return;
    const along = x * dx + y * dy, side = Math.abs(x * dy) + Math.abs(y * dx);
    if ((dx || dy) && along < 4) return;
    const d = dx || dy ? along + side * 2 : Math.hypot(x, y);
    if (d < min) { min = d; best = k; }
  });
  return best;
};
eggFocus = (k) => { if (k < 0) return; this.focusEgg = k; this.setState({ step: k }); this.eggEls()[k].focus(); };
eggKeys = (i, ev) => {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
  if (!d) return; ev.preventDefault(); this.eggFocus(this.eggNext(i, d[0], d[1]));
};
bye = (i) => {
  const el = this.eggEls()[i], on = el && el.getRootNode().activeElement === el && el.matches(':focus-visible'), k = on ? this.eggNext(i, 0, 0) : -1;
  this.setState((s) => ({ gone: { ...s.gone, [i]: true } }));
  if (k >= 0) this.eggFocus(k);
};
eggTap = (i) => {
  if (this.skipTap) return;
  if (this.tr && this.tr.i !== i) return;
  if (this.tr) { this.settle(this.tr); }
  const t = this.begin(i, true); if (!t) return;
  if (this.calm()) { this.settle(t); this.bye(i); return; }
  const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6; t.ax = Math.cos(a); t.ay = Math.sin(a); t.t0 = performance.now();
};
settle = (t) => {
  cancelAnimationFrame(this.tf);
  t.el.style.transform = ''; t.el.style.zIndex = ''; t.el.style.cursor = ''; t.el.style.boxShadow = '';
  t.nb.forEach((n) => { n[0].style.transform = ''; });
  this.draw('', '', 1);
  this.tr = null;
};
dough = (now) => {
  const t = this.tr; if (!t) return;
  const dt = Math.min(0.032, Math.max(0.001, (now - this.last) / 1000)); this.last = now;
  const R = t.g.R, limit = R * 3.05;
  if (t.auto && t.held) { const k = (now - t.t0) / 520, d = R * 5.4 * k * k; t.tx = t.ax * d; t.ty = t.ay * d; }
  const L = Math.hypot(t.tx, t.ty), ux = L ? t.tx / L : 0, uy = L ? t.ty / L : 0;
  if (!t.snapped) {
    // crisp shell barely gives, then the soft inside stretches and lags behind the hand
    const crisp = R * 0.42, give = L < crisp ? L * 0.16 : crisp * 0.16 + (L - crisp) * 0.8;
    const gx = t.held ? ux * give : 0, gy = t.held ? uy * give : 0;
    if (t.held) { const k = 1 - Math.exp(-dt * 15); t.x += (gx - t.x) * k; t.y += (gy - t.y) * k; t.vx = t.vy = 0; }
    else { for (let s = 0; s < 4; s++) { t.vx += (-420 * t.x - 15 * t.vx) * dt / 4; t.vy += (-420 * t.y - 15 * t.vy) * dt / 4; t.x += t.vx * dt / 4; t.y += t.vy * dt / 4; } }
    if (t.held) [0.7, 0.84].forEach((z, n) => { const pq = Math.hypot(t.x, t.y) / limit; if (pq > z && !(t.str > n)) { t.str = n + 1; this.crackle(0.05, 2300, 0.3); this.buzz(4); this.crumbs(t.g.cx + t.x / 2, t.g.cy + t.y / 2, 2, R * 0.4); } });
    if (t.held && !t.cracked && L > crisp) { t.cracked = true; t.el.style.boxShadow = '0 0 0 ' + (R * 0.1).toFixed(1) + 'px #F7BDB2'; this.crackle(0.09, 2600, 0.5); this.buzz(6); this.crumbs(t.g.cx + ux * R, t.g.cy + uy * R, 4, R * 0.7); }
    const p = Math.hypot(t.x, t.y);
    if (t.held && p > limit) {
      t.snapped = true; t.stub = 1; t.sx = t.x; t.sy = t.y;
      this.crackle(0.2, 1500, 0.8); this.note(170, 90, 0, 0.12, 0.22); this.buzz(18);
      this.crumbs(t.g.cx + t.x / 2, t.g.cy + t.y / 2, 9, R * 1.2);
      t.el.style.boxShadow = '0 0 0 ' + (R * 0.1).toFixed(1) + 'px #F7BDB2';
      t.nb.forEach((n) => { const from = n[0].style.transform || 'none'; n[0].style.transform = ''; n[0].animate([{ transform: from }, { transform: 'translate(' + (-ux * R * 0.09 * n[1]).toFixed(1) + 'px,' + (-uy * R * 0.09 * n[1]).toFixed(1) + 'px)', offset: 0.35 }, { transform: 'translate(' + (ux * R * 0.04 * n[1]).toFixed(1) + 'px,' + (uy * R * 0.04 * n[1]).toFixed(1) + 'px)', offset: 0.68 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); });
      if (t.auto) { t.held = false; setTimeout(() => { if (this.tr === t) this.eat(t); }, 170); }
    } else if (!t.held && p < 0.5 && Math.hypot(t.vx, t.vy) < 8) { this.settle(t); return; }
  } else {
    const k = 1 - Math.exp(-dt * 20);
    if (t.held || t.auto) { t.x += (t.tx - t.x) * k; t.y += (t.ty - t.y) * k; }
    t.stub = Math.max(0, t.stub - dt * 4.5);
  }
  this.paint(t);
  this.tf = requestAnimationFrame(this.dough);
};
draw = (D, S, R) => {
  if (!this.waf) return;
  const q = (c) => this.waf.querySelector(c), k = q('.skin'), l = q('.strand'), p = q('.dough'); if (!k || !l || !p) return;
  k.setAttribute('d', D + S); k.setAttribute('stroke-width', (R * 0.2).toFixed(1)); l.setAttribute('d', S); l.setAttribute('stroke-width', (R * 0.09).toFixed(1)); p.setAttribute('d', D);
};
paint = (t) => {
  const R = t.g.R, d = Math.hypot(t.x, t.y), a = Math.atan2(t.y, t.x), q = t.snapped ? t.stub * 0.8 : Math.min(1, d / (R * 3.05));
  const deg = (a * 180 / Math.PI).toFixed(1);
  t.el.style.transform = 'translate(' + t.x.toFixed(1) + 'px,' + t.y.toFixed(1) + 'px) rotate(' + deg + 'deg) scale(' + (1 + 0.17 * q).toFixed(3) + ',' + (1 - 0.1 * q).toFixed(3) + ') rotate(' + (-a * 180 / Math.PI).toFixed(1) + 'deg)';
  if (!t.snapped) t.nb.forEach((n) => { n[0].style.transform = d > 0.3 ? 'translate(' + (Math.cos(a) * R * 0.07 * q * n[1]).toFixed(1) + 'px,' + (Math.sin(a) * R * 0.07 * q * n[1]).toFixed(1) + 'px)' : ''; });
  const c = Math.cos(a), s = Math.sin(a), X = t.g.cx, Y = t.g.cy, P = (u, v) => (X + c * u - s * v).toFixed(1) + ' ' + (Y + s * u + c * v).toFixed(1);
  // the soft inside that is left in the pocket
  const pocket = (z) => { const rx = R * 0.86 * z, ry = R * 1.0 * z; return z < 0.05 ? '' : 'M' + (X - rx).toFixed(1) + ' ' + Y.toFixed(1) + 'a' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 1 1 ' + (2 * rx).toFixed(1) + ' 0a' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 1 1 ' + (-2 * rx).toFixed(1) + ' 0Z'; };
  let D = '', S = '';
  if (!t.snapped && d > 1) {
    // soft neck: wide where it leaves each side, thinning in the middle, with strands that let go one by one
    const f = 1 - q, w = R * (0.78 + 0.08 * f), m = R * (0.07 + 0.8 * Math.pow(f, 1.25)), sag = R * 0.1 * Math.sin(q * 8);
    D = pocket(1) + 'M' + P(R * 0.25, -w) + 'C' + P(R * 0.25 + d * 0.3, -m + sag) + ' ' + P(d * 0.66 - R * 0.2, -m + sag) + ' ' + P(d - R * 0.2, -w) + 'L' + P(d - R * 0.2, w) + 'C' + P(d * 0.66 - R * 0.2, m + sag) + ' ' + P(R * 0.25 + d * 0.3, m + sag) + ' ' + P(R * 0.25, w) + 'Z';
    [[-0.74, 0.74], [0.7, 0.86]].forEach((z) => {
      if (q < 0.42 || q > z[1]) return;
      const v = z[0] * R;
      S += 'M' + P(R * 0.45, v) + 'Q' + P(d * 0.5, v * (1.15 - 0.7 * q) + sag) + ' ' + P(d - R * 0.45, v);
    });
  } else if (t.snapped && t.stub > 0) {
    // both ends of the broken neck shrink back
    const z = t.stub, w = R * 0.7 * z, l = R * (0.6 + 0.85 * z);
    D = pocket(z) + 'M' + P(R * 0.1, -w) + 'Q' + P(l * 0.7, -w * 0.24) + ' ' + P(l, -R * 0.05) + 'L' + P(l * 0.95, R * 0.08) + 'Q' + P(l * 0.68, w * 0.28) + ' ' + P(R * 0.1, w) + 'ZM' + P(d, -w) + 'Q' + P(d - l * 0.95, -w * 0.26) + ' ' + P(d - l * 1.25, -R * 0.06) + 'L' + P(d - l * 1.2, R * 0.05) + 'Q' + P(d - l * 0.9, w * 0.26) + ' ' + P(d, w) + 'Z';
  }
  this.draw(D, S, R);
};
crumbs = (x, y, n, spread) => {
  if (!this.waf || this.calm()) return;
  const all = this.waf.querySelectorAll('.crumb'); this.ci = this.ci || 0;
  for (let k = 0; k < n; k++) {
    const c = all[this.ci++ % all.length], a = Math.random() * 6.28, r = spread * (0.5 + Math.random());
    c.animate([{ opacity: 1, transform: 'translate(' + x + 'px,' + y + 'px)' }, { opacity: 1, transform: 'translate(' + (x + Math.cos(a) * r) + 'px,' + (y + Math.sin(a) * r - 14) + 'px)', offset: 0.4, easing: 'ease-in' }, { opacity: 0, transform: 'translate(' + (x + Math.cos(a) * r * 1.3) + 'px,' + (y + Math.sin(a) * r + 70) + 'px)' }], { duration: 560 + Math.random() * 240, easing: 'ease-out' });
  }
};
eat = (t) => {
  if (t.eating) return; t.eating = true;
  cancelAnimationFrame(this.tf); t.stub = 0; this.paint(t);
  const base = t.el.style.transform, bite = (n) => {
    if (this.tr !== t) return;
    if (n === 3) { t.el.style.webkitMaskImage = ''; t.el.style.maskImage = ''; const i = t.i; this.settle(t); this.bye(i); return; }
    const m = 'radial-gradient(circle at 82% 14%, transparent ' + [38, 72, 100][n] + '%, #000 ' + ([38, 72, 100][n] + 1) + '%)';
    t.el.style.webkitMaskImage = m; t.el.style.maskImage = m;
    t.el.animate([{ transform: base + ' scale(1.1)' }, { transform: base }], { duration: 110 });
    this.crackle(0.08, 2000, 0.5); this.crumbs(t.g.cx + t.x + t.g.R * 0.4, t.g.cy + t.y - t.g.R * 0.3, 4, t.g.R * 0.6);
    setTimeout(() => bite(n + 1), 125);
  };
  bite(0);
};
freshBatch = () => {
  if (this.tr) this.settle(this.tr);
  this.setState({ gone: {} });
  if (this.calm()) return;
  this.eggEls().forEach((el, i) => el.animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.12)', offset: 0.7 }, { transform: 'none' }], { duration: 340, delay: i * 16, easing: 'ease-out', fill: 'backwards' }));
  this.note(200, 420, 0, 0.35, 0.1);
};
anims = () => { const n = this.el && this.el.querySelector('#intro'); return n && n.getAnimations ? n.getAnimations({ subtree: true }) : []; };
skip = () => this.anims().forEach((a) => a.finish());
replay = () => { this.anims().forEach((a) => { a.currentTime = 0; a.play(); }); this.hold(); };
renderVals() {
  const pos = [[0.69, 2.46, 6.94, 24.65], [8.33, 2.46, 6.94, 24.65], [15.97, 2.46, 6.94, 24.65], [23.61, 2.46, 6.94, 24.65], [31.25, 2.46, 6.94, 24.65], [38.89, 2.46, 6.94, 24.65], [46.53, 2.46, 6.94, 24.65], [54.17, 2.46, 6.94, 24.65], [61.81, 2.46, 6.94, 24.65], [69.44, 2.46, 6.94, 24.65], [77.08, 2.46, 6.94, 24.65], [84.72, 2.46, 6.94, 24.65], [92.36, 2.46, 6.94, 24.65], [4.51, 25.94, 6.94, 24.65], [12.15, 25.94, 6.94, 24.65], [19.79, 25.94, 6.94, 24.65], [27.43, 25.94, 6.94, 24.65], [35.07, 25.94, 6.94, 24.65], [42.71, 25.94, 6.94, 24.65], [50.35, 25.94, 6.94, 24.65], [57.99, 25.94, 6.94, 24.65], [65.63, 25.94, 6.94, 24.65], [73.26, 25.94, 6.94, 24.65], [80.9, 25.94, 6.94, 24.65], [88.54, 25.94, 6.94, 24.65], [0.69, 49.42, 6.94, 24.65], [8.33, 49.42, 6.94, 24.65], [15.97, 49.42, 6.94, 24.65], [23.61, 49.42, 6.94, 24.65], [31.25, 49.42, 6.94, 24.65], [38.89, 49.42, 6.94, 24.65], [46.53, 49.42, 6.94, 24.65], [54.17, 49.42, 6.94, 24.65], [61.81, 49.42, 6.94, 24.65], [69.44, 49.42, 6.94, 24.65], [77.08, 49.42, 6.94, 24.65], [84.72, 49.42, 6.94, 24.65], [92.36, 49.42, 6.94, 24.65], [4.51, 72.89, 6.94, 24.65], [12.15, 72.89, 6.94, 24.65], [19.79, 72.89, 6.94, 24.65], [27.43, 72.89, 6.94, 24.65], [35.07, 72.89, 6.94, 24.65], [42.71, 72.89, 6.94, 24.65], [50.35, 72.89, 6.94, 24.65], [57.99, 72.89, 6.94, 24.65], [65.63, 72.89, 6.94, 24.65], [73.26, 72.89, 6.94, 24.65], [80.9, 72.89, 6.94, 24.65], [88.54, 72.89, 6.94, 24.65]], faces = [2, 6, 10, 16, 22, 29, 32, 36, 41], gone = this.state.gone, n = Object.keys(gone).length;
  const eggs = pos.map((e, i) => ({
    label: 'Pull off piece ' + (i + 1), gone: !!gone[i], face: faces.includes(i),
    tab: i === (this.focusEgg ?? 4) && !gone[i] ? 0 : (gone[this.focusEgg ?? 4] && !gone[i] && i === pos.findIndex((_, k) => k > 3 && !gone[k])) ? 0 : -1, down: (ev) => this.eggDown(i, ev), tap: () => this.eggTap(i), keys: (ev) => this.eggKeys(i, ev),
    css: { position: 'absolute', left: e[0] + '%', top: e[1] + '%', width: e[2] + '%', height: e[3] + '%', padding: 0, border: 0, borderRadius: '50%', background: '#FFCB52', cursor: gone[i] ? 'default' : 'grab', opacity: gone[i] ? 0 : 1, pointerEvents: gone[i] ? 'none' : 'auto', touchAction: 'none', userSelect: 'none', WebkitUserSelect: 'none' }
  }));
  const message = n === 0 ? 'Still warm.' : n === 1 ? 'One piece. Very polite.' : n < 6 ? n + ' pieces. Nobody saw that.' : n < 14 ? n + ' pieces. Weren’t you sharing?' : n < 28 ? n + ' pieces. No regrets.' : n + ' pieces. You might need another waffle.';
  const v = { eggs, message, root: this.root, look: this.look, reset: this.freshBatch, skip: this.skip, replay: this.replay, ordering: !!this.state.ordering, openOrder: this.openOrder, closeOrder: this.closeOrder, stay: this.stay, orderKeys: this.orderKeys,
    waffleRef: this.waffleRef, eggMove: this.eggMove, eggUp: this.eggUp,
    say0: () => this.sayIt(0), say1: () => this.sayIt(1), say2: () => this.sayIt(2), sayAll: () => this.sayIt(-1),
    navRef: this.navRef, toggleNav: this.toggleNav, closeNav: this.closeNav, navKeys: this.navKeys, navAria: this.state.nav ? 'true' : 'false', navIs: this.state.nav ? 'yes' : 'no', navOpen: this.state.nav ? 'inline' : 'none', navShut: this.state.nav ? 'none' : 'inline',
    sayNote: this.state.note, toggleSound: () => this.setState((s) => ({ sound: !s.sound })), soundLabel: this.state.sound ? 'Sound on' : 'Sound off', soundOn: this.state.sound ? 'true' : 'false', waveOn: this.state.sound ? 'inline' : 'none', waveOff: this.state.sound ? 'none' : 'inline',
    signRef: this.signRef, grab: this.grab, tug: this.tug, letGo: this.letGo, pullSign: this.pullSign,
    drops: this.state.batch ? this.state.batch.drops : [], found: this.state.batch ? this.state.batch.pun : '',
    rainBox: { position: 'fixed', inset: 0, zIndex: 40, overflow: 'hidden', pointerEvents: 'none', animation: this.state.batch && !this.state.batch.calm ? 'batchout .6s cubic-bezier(.6,0,.9,.5) 3.9s forwards' : 'none' },
    toast: { margin: 0, display: this.state.batch ? 'block' : 'none', padding: '.35em .7em .4em', borderRadius: '32px', background: '#CF2E24', color: '#FFF7EC', fontFamily: "'Bagel Fat One', 'Arial Rounded MT Bold', sans-serif", fontWeight: 400, fontSize: 'clamp(30px, 5.4vw, 72px)', lineHeight: 1.1, textAlign: 'center', textWrap: 'balance', animation: this.state.batch && !this.state.batch.calm ? 'slam .5s cubic-bezier(.3,1.7,.5,1) .35s both' : 'none' } };
  ['waffles', 'snacks', 'tea', 'ice'].forEach((k) => {
    const on = this.state.tab === k;
    v['sel_' + k] = on ? 'true' : 'false'; v['on_' + k] = on ? 'yes' : 'no'; v['ti_' + k] = on ? 0 : -1;
    v['bg_' + k] = on ? '#CF2E24' : '#FFF7EC'; v['fg_' + k] = on ? '#FFF7EC' : '#CF2E24'; v['pick_' + k] = () => this.setState({ tab: k });
  });
  v.tabKeys = this.tabKeys;
  ['hero', 'egg', 'boba', 'fish', 'waffle'].forEach((k) => { v['say_' + k] = this.state.poked === k; v['poke_' + k] = (ev) => this.poke(k, ev); });
  let day = 0, now = 720;
  try {
    const q = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach((p) => { q[p.type] = p.value; });
    day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(q.weekday); now = Number(q.hour) * 60 + Number(q.minute);
  } catch (e) {}
  const clock = (m) => { const h = Math.floor(m / 60), k = m % 60; return ((h + 11) % 12 + 1) + (k ? ':' + String(k).padStart(2, '0') : '') + (h < 12 ? ' am' : ' pm'); };
  [['A', 660, 1080, -1], ['B', 750, 1110, 3]].forEach((z) => {
    const off = day === z[3], open = !off && now >= z[1] && now < z[2];
    v['dot' + z[0]] = open ? '#CF2E24' : '#FFF7EC';
    v['st' + z[0]] = open ? 'open until ' + clock(z[2]) : !off && now < z[1] ? 'opens at ' + clock(z[1]) : (day + 1) % 7 === z[3] ? 'closed, opens Thursday' : 'closed, opens tomorrow at ' + clock(z[1]);
  });
  return v;
}
render() {
  const v = this.renderVals();
  return (
    <div id="top" ref={v.root} onMouseMove={v.look} style={{ overflowX: 'clip', background: '#FFF7EC', color: '#7A130C', fontFamily: "'Fredoka', 'Trebuchet MS', sans-serif", fontWeight: '500' }}>
      <Intro v={v} />
      <a href="#main" className="skiplink">Skip to main content</a>
      <EggRain v={v} />
      <OrderDialog v={v} />
      <Header v={v} />
      <main id="main" tabIndex="-1" style={{ outline: 'none' }}>
        <Hero v={v} />
        <What v={v} />
        <Menu v={v} />
        <About v={v} />
        <Visit v={v} />
      </main>
      <Footer v={v} />
    </div>
  );
}
}
