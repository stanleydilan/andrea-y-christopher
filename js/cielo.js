/* Cielo: el scroll recorre el día. Fases: 0 amanecer, 1 día, 2 tarde, 3 ocaso, 4 noche. */
{
  const capas = I.$$('#cielo .capa'), sol = I.$('#sol'), luna = I.$('#luna'), estrellas = I.$('#estrellas');
  let paradas = [];
  I.medidas.push(() => {
    paradas = I.$$('[data-cielo]').map(e => [I.arriba(e) + e.offsetHeight / 2 - I.S.vh / 2, +e.dataset.cielo]);
    const x = I.lienzo(estrellas), z = I.semilla(9);
    for (let i = 0; i < 190; i++) { x.globalAlpha = .3 + z() * .7; x.fillStyle = z() > .8 ? '#ffd9b8' : '#fff'; x.beginPath(); x.arc(z() * estrellas.clientWidth, z() * estrellas.clientHeight * .92, .5 + z() * z() * 1.5, 0, 7); x.fill(); }
  });
  const nube = (w, o) => `<svg viewBox="0 0 220 90" style="width:${w}px;opacity:${o}"><path d="M24 78C0 78 2 50 26 50C26 24 62 18 74 36C86 2 142 4 146 40C172 28 200 44 194 62C214 62 214 78 200 78Z" fill="#fff"/><path d="M24 78C10 78 6 70 8 62C40 72 150 74 194 62C214 62 214 78 200 78Z" fill="#f3cfdc" opacity=".55"/></svg>`;
  const datos = [[230, .85, .1, .12, .35], [130, .6, .7, .3, .18], [180, .75, .45, .62, .28], [270, .9, .85, .85, .42], [110, .5, .15, .48, .14]];
  const cont = I.$('#nubes'); cont.innerHTML = datos.map(d => nube(d[0], d[1])).join('');
  const nubes = [...cont.children];
  const tramo = (p, v) => { const i = Math.min(v.length - 2, Math.floor(p)); return I.mez(v[i], v[i + 1], p - i); };
  I.ticks.push(S => {
    let f = paradas[0]?.[1] ?? 0;
    for (let i = 0; i < paradas.length - 1; i++) { const [a, fa] = paradas[i], [b, fb] = paradas[i + 1]; if (S.y >= a) f = I.mez(fa, fb, I.suave(((S.y - a) / (b - a) - .22) / .56)); }
    S.fase = f;
    capas.forEach((c, k) => { if (k) c.style.opacity = I.lim(f - k + 1).toFixed(3); });
    sol.style.transform = `translate3d(${tramo(f, [.5, .13, .2, .5, .5]) * S.vw - 90}px,${tramo(f, [.76, .06, .2, .66, 1.3]) * S.vh - 90}px,0)`;
    luna.style.transform = `translate3d(16px,${I.mez(S.vh, 12, I.suave(f - 3))}px,0)`;
    luna.style.opacity = I.lim((f - 3.2) * 2); estrellas.style.opacity = I.lim((f - 3.1) * 1.3);
    cont.style.opacity = 1 - .85 * I.lim(f - 3);
    nubes.forEach((n, i) => {
      const [w, , px, py, v] = datos[i], W = S.vw + w * 1.4, H = S.vh + 160;
      const x = ((px * W + S.t * (4 + i * 2)) % W) - w, y = (((py * H - S.y * v) % H) + H) % H - 110;
      n.style.transform = `translate3d(${x}px,${y}px,0)`;
    });
  });
}
