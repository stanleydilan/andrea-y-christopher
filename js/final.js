/* Final: las estrellas se juntan y forman las iniciales. */
{
  const sec = I.$('#final'), m = {}; let pts = [], ult = 0;
  I.medidas.push(() => {
    m.a = I.arriba(sec); m.h = sec.offsetHeight;
    const W = Math.min(I.S.vw, 620), H = 240, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true }), t = window.CONFIG.novios.map(n => n[0]).join(' & ');
    let s = Math.min(180, I.S.vh * .23); do { x.font = `700 ${s}px 'Cormorant Garamond',serif`; s -= 6; } while (x.measureText(t).width > W * .8);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, W / 2, H / 2);
    const d = x.getImageData(0, 0, W, H).data, todos = [], z = I.semilla(31);
    for (let b = 0; b < H; b += 3) for (let a = 0; a < W; a += 3) if (d[(b * W + a) * 4 + 3] > 130) todos.push([a + z() * 2 - W / 2, b + z() * 2 - H / 2]);
    while (todos.length > 950) todos.splice(z() * todos.length | 0, 1);
    pts = todos.map(p => ({ x: p[0], y: p[1], ox: (z() - .5) * 1.3, oy: z() * 1.1 - .1, r: .8 + z() * 1.3, d: z() * .4, o: z() * 6 }));
  });
  I.fx.fondo.push((x, S) => {
    const p = I.lim((S.y - m.a + S.vh * .55) / (S.vh * .95)); if (p <= 0 || !I.abierto) return;
    x.fillStyle = '#ffe9c9';
    for (const e of pts) {
      const u = I.suave((p - e.d) / .6), a = (1 - u) * 1.6, tx = S.vw / 2 + e.x, ty = S.vh * .155 + e.y;
      const px = I.mez(S.vw * (.5 + e.ox), tx, u) + Math.sin(a * 3) * 40 * (1 - u), py = I.mez(S.vh * e.oy, ty, u);
      x.globalAlpha = I.lim(p * 4) * (.6 + .4 * Math.sin(S.t * 2.4 + e.o)); x.beginPath(); x.arc(px, py, e.r, 0, 7); x.fill();
    }
    x.globalAlpha = 1;
    if (p >= 1 && S.t - ult > 2.1) { ult = S.t; I.fx.fuego(I.az(S.vw * .15, S.vw * .85), I.az(S.vh * .1, S.vh * .3)); }
  });
}
