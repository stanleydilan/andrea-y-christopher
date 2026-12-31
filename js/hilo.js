/* El hilo rojo: una paloma lo va tejiendo por la página a medida que se hace scroll. */
{
  const c = I.$('#hilo'); let x = I.lienzo(c), tramos = [];
  const ave = { x: -80, y: 200, dir: 1, giro: 0, suelta: 1 };
  const curva = p => { // Catmull-Rom con puntos cada pocos píxeles
    const r = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], d = p[i + 1], e = p[i + 2] || d, n = Math.max(2, Math.hypot(d[0] - b[0], d[1] - b[1]) / 9 | 0);
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; r.push([0, 1].map(j => .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t3))); }
    }
    r.push(p.at(-1)); return r;
  };
  const figuras = {
    corazon(cx, cy, r) {
      const p = [[cx - r * 1.5, cy - r * 1.5], [cx - r * 1.55, cy + r * .1], [cx - r * .75, cy + r * 1.02]];
      for (let i = 0; i <= 30; i++) { const t = Math.PI - i / 30 * Math.PI * 2; p.push([cx + Math.sin(t) ** 3 * r, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 * r]); }
      p.push([cx + r * .75, cy + r * 1.25]); return p;
    },
    lazada(cx, cy, r) { // corazón que entra por la izquierda y sale por la derecha
      return figuras.corazon(cx, cy, r).slice(1);
    },
    anillos(cx, cy, r) {
      const p = [];
      for (let i = 0; i <= 26; i++) { const t = -Math.PI / 2 - .4 - i / 26 * 6.283; p.push([cx - r * .55 + Math.cos(t) * r * .8, cy + Math.sin(t) * r * .8]); }
      for (let i = 0; i <= 30; i++) { const t = -Math.PI / 2 - .5 + i / 26 * 6.283; p.push([cx + r * .55 + Math.cos(t) * r * .8, cy + Math.sin(t) * r * .8]); }
      return p;
    },
  };
  I.medidas.push(() => {
    x = I.lienzo(c);
    tramos = I.$$('[data-tramo]').map(sec => {
      const p = [], fijo = 'fijo' in sec.dataset, base = fijo ? I.$('.fija', sec).getBoundingClientRect().top : -scrollY;
      I.$$('[data-nudo]', sec).forEach(e => {
        const r = e.getBoundingClientRect(), y = r.top - base, f = figuras[e.dataset.nudo];
        if (f) p.push(...f(r.left + r.width / 2, y + r.height / 2, Math.min(r.width, r.height) * .42));
        else p.push([r.left + r.width * +e.dataset.nudo, y + r.height * (+e.dataset.v || .5)]);
      });
      if (p.length < 2) return null;
      const pts = curva(p); let k = pts[0][1];
      pts.forEach((q, i) => { if (i) k = Math.max(q[1], k + .32 * Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1])); q[2] = k; });
      if (fijo) { // escena quieta: el hilo avanza con el scroll, no con la altura
        const a = I.arriba(sec), h = sec.offsetHeight - I.S.vh; pts.fijo = { a, h };
        pts.forEach((q, i) => q[2] = a + h * .86 * i / pts.length);
      }
      return pts;
    }).filter(Boolean);
  });
  I.ticks.push((S, dt) => {
    x.clearRect(0, 0, S.vw, c.clientHeight);
    if (!I.abierto) return;
    I.fx.fondo.forEach(f => f(x, S, dt));
    const metaS = S.y + S.vh * .64; let punta = null;
    const noche = I.lim(S.fase - 3);
    x.lineCap = x.lineJoin = 'round';
    for (const pts of tramos) {
      const F = pts.fijo, meta = F ? S.y : metaS, dy = F ? S.y - F.a - I.lim(S.y - F.a, 0, F.h) : S.y;
      if (meta < pts[0][2] || (F && S.y > F.a + F.h + S.vh)) continue;
      let a = 0, b = pts.length - 1;
      while (a < b) { const m = (a + b + 1) >> 1; pts[m][2] <= meta ? a = m : b = m - 1; }
      x.beginPath(); let pluma = false;
      for (let i = 0; i <= a; i++) { const y = pts[i][1] - dy; if (y < -60 || y > S.vh + 160) { pluma = false; continue; } pluma ? x.lineTo(pts[i][0], y) : x.moveTo(pts[i][0], y); pluma = true; }
      x.strokeStyle = noche > .5 ? 'rgba(255,255,255,.12)' : 'rgba(110,8,42,.16)'; x.lineWidth = 6; x.stroke();
      x.strokeStyle = noche > .5 ? '#ff5f83' : '#cf1745'; x.lineWidth = 2.6; x.stroke();
      if (a < pts.length - 1) { const q = pts[a], w = pts[Math.min(pts.length - 1, a + 5)]; punta = [q[0], q[1] - dy, w[0] - q[0], w[1] - q[1]]; }
    }
    // la paloma va en la punta del hilo; sin hilo, acompaña desde el borde
    const libre = !punta || S.y < S.vh * .3;
    if (libre) punta = [ave.x > S.vw / 2 ? S.vw + 110 : -110, S.vh * .18, ave.x > S.vw / 2 ? 9 : -9, -20];
    ave.suelta += ((libre ? 1 : 0) - ave.suelta) * (1 - Math.exp(-dt * 5));
    const k = I.mez(1, 1 - Math.exp(-dt * 4), I.lim(ave.suelta * 6));
    ave.x += (punta[0] - ave.x) * k; ave.y += (punta[1] - ave.y) * k;
    if (Math.abs(punta[2]) > 4) ave.dir += (Math.sign(punta[2]) - ave.dir) * (1 - Math.exp(-dt * 12));
    ave.giro += (I.lim(punta[3] / 60, -.5, .5) - ave.giro) * .1;
  });
  I.fx.dibujos.push((x, S) => {
    if (!I.abierto || I.quieto || S.y < S.vh * .15) return;
    const rapido = 1.6 + Math.min(1.6, Math.abs(S.v) / 900);
    ave.fase = (ave.fase || 0) + rapido / 60;
    const d = ave.dir >= 0 ? 1 : -1;
    I.paloma(x, ave.x - d * 26, ave.y + 6, 92, ave.fase, d, ave.giro);
  });
}
