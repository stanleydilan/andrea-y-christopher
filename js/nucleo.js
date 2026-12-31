/* Núcleo: utilidades, estado del scroll y bucle único de animación. */
const I = window.I = {
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => [...r.querySelectorAll(s)],
  lim: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  mez: (a, b, t) => a + (b - a) * t,
  suave: t => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t)),
  az: (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a),
  espera: ms => new Promise(r => setTimeout(r, ms)),
  quieto: matchMedia('(prefers-reduced-motion: reduce)').matches,
  abierto: false,
  S: { y: 0, v: 0, vh: innerHeight, vw: innerWidth, t: 0, fase: 0 },
  ticks: [], medidas: [],
  semilla(n) { return () => (n = (n * 16807) % 2147483647) / 2147483647; },
  /* Lleva la pantalla hasta centrar un elemento y avisa al llegar. Recalcula la meta en cada paso,
     así funciona aunque se cierre el teclado del móvil o cambie la altura de la página. */
  centrar(el, ms = 1100) {
    return new Promise(listo => {
      const y0 = scrollY, t0 = performance.now(), alto = () => window.visualViewport?.height || innerHeight;
      const meta = () => { const r = el.getBoundingClientRect(); return r.top + scrollY + r.height / 2 - alto() / 2; };
      if (I.quieto) { scrollTo(0, meta()); return listo(); }
      const paso = t => { const p = Math.min(1, (t - t0) / ms); scrollTo(0, I.mez(y0, meta(), I.suave(p))); p < 1 ? requestAnimationFrame(paso) : listo(); };
      requestAnimationFrame(paso);
    });
  },
  arriba(el) { return el.getBoundingClientRect().top + scrollY; },
  /* progreso 0..1 de un bloque alto con escena fija dentro */
  progreso(m) { return I.lim((I.S.y - m.a) / Math.max(1, m.h - I.S.vh)); },
  lienzo(c) {
    const d = Math.min(devicePixelRatio || 1, 2), x = c.getContext('2d');
    const w = c.clientWidth, h = c.clientHeight;
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    return x;
  },
  medir() {
    const r = I.$('#regla').getBoundingClientRect();
    I.S.vh = r.height; I.S.vw = document.documentElement.clientWidth;
    I.medidas.forEach(f => f());
  },
  iniciar() {
    I.medir();
    let ancho = innerWidth, espera;
    const otra = () => { clearTimeout(espera); espera = setTimeout(I.medir, 120); };
    addEventListener('resize', () => { if (innerWidth !== ancho || innerWidth > 800) { ancho = innerWidth; otra(); } });
    const obs = new ResizeObserver(otra); obs.observe(I.$('main'));
    document.fonts?.ready.then(otra);
    let antes = performance.now();
    I.S.y = scrollY;
    const paso = ahora => {
      requestAnimationFrame(paso);
      const dt = Math.min(50, ahora - antes) / 1000; antes = ahora;
      const S = I.S, previo = S.y;
      S.t += dt; S.y += (scrollY - S.y) * (I.quieto ? 1 : 1 - Math.exp(-dt * 11));
      if (Math.abs(scrollY - S.y) < .3) S.y = scrollY;
      S.v += ((S.y - previo) / Math.max(dt, .004) - S.v) * .2;
      for (const f of I.ticks) f(S, dt);
    };
    requestAnimationFrame(paso);
  },
};
