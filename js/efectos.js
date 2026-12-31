/* Lienzo frontal: bandadas, pétalos, confeti, fuegos artificiales y farolitos. */
{
  const c = I.$('#fx'); let x = I.lienzo(c);
  const { az, S } = I;
  const aves = [], parts = [], faroles = [], ambiente = [];
  const rosas = ['#ff8fa6', '#ffd0d6', '#e2264f', '#ffc2a3', '#fff4f2'];
  const fiesta = ['#e2264f', '#ffc94d', '#ff8fa6', '#fff', '#7cc6ea', '#c994d8'];
  I.medidas.push(() => { x = I.lienzo(c); });

  // halo reutilizable para farolitos y luciérnagas
  const halo = document.createElement('canvas'); halo.width = halo.height = 64;
  { const h = halo.getContext('2d'), g = h.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,214,130,.9)'); g.addColorStop(.3, 'rgba(255,160,90,.35)'); g.addColorStop(1, 'rgba(255,120,80,0)'); h.fillStyle = g; h.fillRect(0, 0, 64, 64); }

  const fx = I.fx = {
    fondo: [], // detrás del contenido
    dibujos: [], // otros módulos dibujan aquí encima
    bandada(n, px, py, o = {}) {
      if (I.quieto) return;
      for (let i = 0; i < n && aves.length < 34; i++) {
        const a = az(o.a0 ?? -2.7, o.a1 ?? -.45), v = az(120, 260) * (o.vel || 1);
        aves.push({ x: px + az(-20, 20), y: py + az(-15, 15), vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: az(34, 60), crece: az(8, 34) * (o.crece ?? 1), f: az(), r: az(2.4, 3.4), o: az(6), e: -i * (o.pausa ?? .05) });
      }
    },
    cruce(n = 7) { // bandada en V que cruza la pantalla
      if (I.quieto) return;
      const d = Math.random() > .5 ? 1 : -1, y0 = S.vh * az(.3, .6);
      for (let i = 0; i < n; i++) {
        const k = Math.ceil(i / 2) * (i % 2 ? 1 : -1);
        aves.push({ x: (d > 0 ? -50 : S.vw + 50) - d * Math.abs(k) * 42, y: y0 + k * 26, vx: d * 165, vy: -46, t: 58 - Math.abs(k) * 5, crece: 0, f: i * .13, r: 2.3, o: i, e: 0 });
      }
    },
    petalos(px, py, n = 14) { for (let i = 0; i < n; i++) { const a = az(6.28), v = az(40, 190); parts.push({ k: 'p', x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70, g: 120, v: 1, d: az(.35, .6), r: az(5, 9), a, w: az(-5, 5), c: rosas[az(5) | 0] }); } },
    confeti(px, py, n = 70) { if (I.quieto) n = 10; for (let i = 0; i < n; i++) { const a = az(-2.6, -.5), v = az(180, 620); parts.push({ k: 'c', x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 520, v: 1, d: az(.3, .5), r: az(4, 8), a, w: az(-9, 9), c: fiesta[az(6) | 0] }); } },
    fuego(px, py) {
      const col = fiesta[az(6) | 0], cora = Math.random() > .55, n = I.quieto ? 14 : 58;
      for (let i = 0; i < n; i++) {
        const a = i / n * 6.283; let vx, vy;
        if (cora) { vx = 13 * Math.sin(a) ** 3 * 11; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 9; }
        else { const v = i % 2 ? 150 : 88; vx = Math.cos(a) * v; vy = Math.sin(a) * v; }
        parts.push({ k: 'f', x: px, y: py, vx, vy, g: 46, v: 1, d: az(.55, .75), r: 2.2, c: i % 3 ? col : '#fff' });
      }
    },
    farol(o = {}) { faroles.push({ x: o.x ?? az(S.vw), y: o.y ?? S.vh + 40, t: o.t ?? az(12, 30), v: az(14, 32), o: az(6), nombre: o.nombre }); },
  };
  for (let i = 0; i < (I.quieto ? 0 : 16); i++) ambiente.push({ x: az(), y: az(), r: az(4, 8), a: az(6), w: az(.4, 1.5), v: az(.03, .07), c: rosas[az(5) | 0] });

  const petalo = (x, p, px, py, r, a, al) => {
    x.globalAlpha = al; x.save(); x.translate(px, py); x.rotate(a); x.scale(1, .45 + .5 * Math.abs(Math.sin(a * 1.3)));
    x.fillStyle = p.c; x.beginPath(); x.moveTo(0, r); x.bezierCurveTo(-r * 1.1, 0, -r * .6, -r, 0, -r * .7); x.bezierCurveTo(r * .6, -r, r * 1.1, 0, 0, r); x.fill(); x.restore();
  };
  const dibFarol = (x, f, al) => {
    const t = f.t, px = f.x, py = f.y; x.globalAlpha = al; x.drawImage(halo, px - t * 2.4, py - t * 2.2, t * 4.8, t * 4.8);
    const g = x.createLinearGradient(0, py - t, 0, py + t * .8); g.addColorStop(0, '#f2643c'); g.addColorStop(1, '#ffdf8a'); x.fillStyle = g;
    x.beginPath(); x.moveTo(px - t * .45, py + t * .8); x.bezierCurveTo(px - t * .95, py - t * .5, px - t * .55, py - t, px, py - t);
    x.bezierCurveTo(px + t * .55, py - t, px + t * .95, py - t * .5, px + t * .45, py + t * .8); x.closePath(); x.fill();
    x.fillStyle = '#fff3c4'; x.beginPath(); x.ellipse(px, py + t * .74, t * .42, t * .1, 0, 0, 7); x.fill();
    if (f.nombre) { x.fillStyle = '#5a1030'; x.font = '700 13px Figtree,sans-serif'; x.textAlign = 'center'; x.fillText(f.nombre.slice(0, 12), px, py + 4); }
  };
  fx.fondo.push((x, S) => { // luciérnagas y farolitos, detrás de textos y formulario
    const noche = I.lim((S.fase - 3.2) / .6); if (!noche) return;
    for (const p of ambiente) { x.globalAlpha = noche * (.4 + .4 * Math.sin(p.a * 3)); x.drawImage(halo, p.x * S.vw - 9, p.y * S.vh * 1.05 - 29, 18, 18); }
    for (const f of faroles) dibFarol(x, f, noche * (f.nombre ? 1 : .7));
    x.globalAlpha = 1;
  });
  I.ticks.push((S, dt) => {
    x.clearRect(0, 0, S.vw, c.clientHeight);
    const noche = I.lim((S.fase - 3.2) / .6);
    for (const p of ambiente) { // pétalos de día, luciérnagas de noche
      p.y += p.v * dt - S.v * dt / S.vh * .35; p.a += p.w * dt; p.y = (p.y % 1.1 + 1.1) % 1.1;
      const px = p.x * S.vw + Math.sin(p.a) * 24, py = p.y * S.vh * 1.05 - 20;
      if (noche < 1) petalo(x, p, px, py, p.r, p.a, .85 * (1 - noche) * (I.abierto ? 1 : .55));
    }
    if (noche > .3 && faroles.length < 8 && !I.quieto && Math.random() < dt * .9) fx.farol();
    for (let i = faroles.length; i--;) {
      const f = faroles[i]; f.y -= f.v * dt + S.v * dt * .25 * (f.t / 30); f.x += Math.sin(S.t * .7 + f.o) * 8 * dt;
      if (f.y < -60 || (noche === 0)) { faroles.splice(i, 1); continue; }
    }
    x.globalAlpha = 1;
    for (let i = aves.length; i--;) {
      const b = aves[i]; if ((b.e += dt) < 0) continue;
      b.x += b.vx * dt; b.y += (b.vy + Math.sin(S.t * 2 + b.o) * 22) * dt - S.v * dt * .3; b.t += b.crece * dt; b.vy -= 18 * dt;
      I.paloma(x, b.x, b.y, b.t * 1.7, S.t * b.r + b.f, b.vx > 0 ? 1 : -1, I.lim(b.vy / 420, -.6, .4));
      if (b.y < -120 || b.x < -400 || b.x > S.vw + 400) aves.splice(i, 1);
    }
    for (let i = parts.length; i--;) {
      const p = parts[i]; p.v -= p.d * dt; if (p.v <= 0) { parts.splice(i, 1); continue; }
      const roce = Math.exp(-dt * (p.k === 'f' ? 1.3 : 1.8)); p.vx *= roce; p.vy = p.vy * roce + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt - S.v * dt;
      if (p.w) p.a += p.w * dt;
      if (p.k === 'p') petalo(x, p, p.x, p.y, p.r, p.a, Math.min(1, p.v * 2));
      else if (p.k === 'c') { x.globalAlpha = Math.min(1, p.v * 3); x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, Math.cos(p.a * 2)); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.5); x.restore(); }
      else { x.globalAlpha = p.v; x.strokeStyle = p.c; x.lineWidth = p.r; x.lineCap = 'round'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .07, p.y - p.vy * .07); x.stroke(); }
    }
    x.globalAlpha = 1;
    for (const f of fx.dibujos) f(x, S, dt);
    x.globalAlpha = 1;
  });
}
