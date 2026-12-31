/* Flores y follaje con volumen: se pintan una vez en lienzo y se reutilizan como imagen. */
{
  const T = 300, z = I.semilla(4242), al = (a, b) => a + z() * (b - a);
  const tonos = { // [fondo del pétalo, medio, borde, sombra]
    marfil: ['#eec3b4', '#fdeae1', '#fffaf6', 'rgba(150,70,70,.42)'],
    rubor: ['#d97f8e', '#f6bcc2', '#ffe6e6', 'rgba(140,30,60,.42)'],
    rosa: ['#a83456', '#dc6d87', '#f7aab8', 'rgba(100,8,40,.48)'],
    vino: ['#4c0620', '#8f1539', '#c33a5d', 'rgba(40,0,16,.6)'],
  };
  const lienzo = f => { const c = document.createElement('canvas'); c.width = c.height = T; const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; f(x); return c.toDataURL('image/png'); };
  const petalo = (x, ang, dist, w, h, [a, b, c, s], hondo) => {
    x.save(); x.rotate(ang); x.translate(0, -dist);
    const m = al(-.12, .12) * w, o = [al(.9, 1.06), al(.86, .98), al(.9, 1.06)];
    x.beginPath(); x.moveTo(0, h * .5);
    x.bezierCurveTo(-w * .5, h * .34, -w * .72, -h * .18, -w * .42, -h * .42 * o[0]);
    x.bezierCurveTo(-w * .26, -h * .56 * o[0], -w * .1, -h * .5, m, -h * .47 * o[1]);
    x.bezierCurveTo(w * .14, -h * .55, w * .3, -h * .55 * o[2], w * .44, -h * .4 * o[2]);
    x.bezierCurveTo(w * .72, -h * .16, w * .5, h * .34, 0, h * .5); x.closePath();
    const g = x.createRadialGradient(0, h * .55, h * .06, 0, h * .3, h * .98);
    g.addColorStop(0, a); g.addColorStop(.28 + hondo * .3, a); g.addColorStop(.62 + hondo * .14, b); g.addColorStop(1, c);
    x.shadowColor = s; x.shadowBlur = 11; x.shadowOffsetY = 3; x.fillStyle = g; x.fill(); x.shadowColor = 'transparent';
    x.save(); x.clip(); x.strokeStyle = a; x.globalAlpha = .13; x.lineWidth = 1;
    for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(i * w * .02, h * .45); x.quadraticCurveTo(i * w * .11, 0, i * w * .1, -h * .5); x.stroke(); }
    x.restore(); x.strokeStyle = c; x.globalAlpha = .65; x.lineWidth = 1.2; x.stroke(); x.restore();
  };
  const peonia = t => lienzo(x => {
    x.translate(T / 2, T / 2); let g = al(0, 6);
    [[6, 74, 138, 112], [6, 60, 122, 104], [6, 46, 100, 90], [5, 33, 82, 76], [5, 21, 60, 60], [4, 12, 42, 44], [3, 5, 28, 32]].forEach(([n, d, w, h], k) => {
      g += .5; for (let i = 0; i < n; i++) petalo(x, g + i / n * 6.283 + al(-.1, .1), d * al(.94, 1.05), w * al(.9, 1.08), h * al(.92, 1.06), t, k / 7);
    });
  });
  const ranunculo = t => lienzo(x => {
    x.translate(T / 2, T / 2); let g = 0;
    for (let k = 0; k < 11; k++) { const r = 1 - k / 11.6, n = Math.max(4, 9 - (k >> 1)); g += .37; for (let i = 0; i < n; i++) petalo(x, g + i / n * 6.283, 80 * r, 92 * r + 8, 78 * r + 10, t, k / 13); }
    const c = x.createRadialGradient(0, 0, 1, 0, 0, 17); c.addColorStop(0, '#6d8a4e'); c.addColorStop(1, 'rgba(140,165,95,0)'); x.fillStyle = c; x.beginPath(); x.arc(0, 0, 17, 0, 7); x.fill();
  });
  const anemona = t => lienzo(x => {
    x.translate(T / 2, T / 2);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) petalo(x, i / 6 * 6.283 + k * .52, 70 - k * 10, 100, 124 - k * 12, t, 0);
    x.strokeStyle = '#3b1230'; x.fillStyle = '#3b1230';
    for (let i = 0; i < 44; i++) { const a = al(0, 6.283), r = al(26, 42); x.globalAlpha = .7; x.lineWidth = 1; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * r, Math.sin(a) * r); x.stroke(); x.globalAlpha = 1; x.beginPath(); x.arc(Math.cos(a) * r, Math.sin(a) * r, 2.6, 0, 7); x.fill(); }
    const c = x.createRadialGradient(-5, -6, 2, 0, 0, 19); c.addColorStop(0, '#7b4266'); c.addColorStop(1, '#260a1f'); x.fillStyle = c; x.beginPath(); x.arc(0, 0, 18, 0, 7); x.fill();
  });
  const hojita = (x, px, py, ang, l, w, a, b) => {
    x.save(); x.translate(px, py); x.rotate(ang); const g = x.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, a); g.addColorStop(.5, a); g.addColorStop(.52, b); g.addColorStop(1, b);
    x.shadowColor = 'rgba(25,55,45,.28)'; x.shadowBlur = 5; x.shadowOffsetY = 2; x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-w, -l * .25, -w * .8, -l * .8, 0, -l); x.bezierCurveTo(w * .8, -l * .8, w, -l * .25, 0, 0); x.fill();
    x.shadowColor = 'transparent'; x.strokeStyle = 'rgba(240,250,235,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -l * .92); x.stroke(); x.restore();
  };
  // ramas: nacen abajo al centro y crecen hacia arriba
  const rama = f => lienzo(x => { x.translate(T / 2, T - 6); f(x); });
  const tallo = (t, c = 34) => [Math.sin(t * 2.2) * c, -t * 270];
  const eucalipto = rama(x => {
    x.strokeStyle = '#8a7a62'; x.lineWidth = 3; x.beginPath(); for (let t = 0; t <= 1; t += .05) x.lineTo(...tallo(t)); x.stroke();
    for (let i = 0; i < 10; i++) { const t = .08 + i * .092, [a, b] = tallo(t), l = 62 - i * 3.6; for (const s of [-1, 1]) hojita(x, a, b, s * al(.85, 1.2) + .1, l, l * .52, ['#8fb3a4', '#9dbdaa', '#7fa596'][i % 3], ['#6f9788', '#7ea392', '#64897d'][i % 3]); }
    hojita(x, ...tallo(.97), .25, 28, 11, '#a9c7b4', '#86a996');
  });
  const olivo = rama(x => {
    x.strokeStyle = '#6f6a4c'; x.lineWidth = 2.6; x.beginPath(); for (let t = 0; t <= 1; t += .05) x.lineTo(...tallo(t, -30)); x.stroke();
    for (let i = 0; i < 13; i++) { const [a, b] = tallo(.06 + i * .072, -30); hojita(x, a, b, (i % 2 ? 1 : -1) * al(.55, .95), 82 - i * 3, 13, i % 3 ? '#5f8364' : '#54775c', i % 3 ? '#45684f' : '#3d5e49'); }
  });
  const nube = rama(x => {
    for (let i = 0; i < 34; i++) { const a = al(-.62, .62), r = al(120, 268), px = Math.sin(a) * r, py = -Math.cos(a) * r; x.strokeStyle = 'rgba(120,145,105,.75)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(px * .25, py * .6, px, py); x.stroke(); for (let k = 0; k < 4; k++) { x.fillStyle = k ? '#fff' : '#ffe4e6'; x.beginPath(); x.arc(px + al(-7, 7), py + al(-7, 7), al(3, 6), 0, 7); x.fill(); } }
  });
  const F = [peonia(tonos.marfil), peonia(tonos.rubor), peonia(tonos.rosa), ranunculo(tonos.vino), ranunculo(tonos.rubor), anemona(tonos.marfil), ranunculo(tonos.marfil)];
  const R = [eucalipto, olivo, nube];

  const img = (src, x, y, w, h, i) => `<image class="brote" href="${src}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" style="--i:${i}"/>`;
  const flor = (x, y, r, k, giro, i = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro | 0})">${img(F[k], -r, -r, 2 * r, 2 * r, i)}</g>`;
  const hoja = (x, y, l, giro, k, i = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro | 0})">${img(R[k], -l / 2, -l, l, l, i)}</g>`;

  /* Arco 400x800: follaje continuo y flores agrupadas, más cargado arriba a la izquierda y en las bases */
  const punto = u => {
    if (u < .34) return [24, 800 - u / .34 * 560, 0];
    if (u > .66) return [376, 240 + (u - .66) / .34 * 560, 180];
    const a = Math.PI * (1 - (u - .34) / .32); return [200 + 176 * Math.cos(a), 240 - 180 * Math.sin(a), 90 - a * 180 / Math.PI + 0];
  };
  I.arco = () => {
    const q = I.semilla(91), n = (a, b) => a + q() * (b - a), hojas = [], flores = [], N = 46;
    for (let k = 0; k <= N; k++) {
      const u = k / N, [x, y, g] = punto(u), i = Math.min(k, N - k);
      hojas.push(hoja(x, y, n(92, 124), g + n(-34, 34), k % 2, i), k % 2 ? hoja(x, y, n(54, 72), g + n(28, 58), 0, i) : hoja(x, y, n(74, 104), g - n(50, 100), 1, i));
      if (k % 4 === 1) hojas.push(hoja(x, y, n(80, 105), g + n(-90, 90), 2, i));
    }
    const grupo = (u, tam, lista) => lista.forEach(([k, r, du, dn], i) => { const [x, y, g] = punto(u + du), a = g * Math.PI / 180; flores.push([r, flor(x + Math.cos(a) * dn, y + Math.sin(a) * dn, r * tam, k, n(0, 360), 7 + i * 3)]); });
    grupo(.41, 1, [[0, 47, 0, 0], [2, 38, .062, 6], [3, 29, -.062, 10], [5, 30, .035, -26], [4, 27, -.035, -22], [6, 23, .108, -6], [3, 21, .09, 22], [1, 25, -.105, -4]]);
    grupo(.63, .92, [[1, 42, 0, 0], [5, 31, .058, 6], [3, 26, -.05, -8], [6, 24, .04, -24], [2, 27, .105, 0]]);
    grupo(.035, 1.05, [[1, 47, 0, 4], [3, 32, .062, -6], [0, 38, .1, 8], [5, 28, .148, -4], [4, 22, .19, 6]]);
    grupo(.965, 1.05, [[0, 48, 0, 4], [2, 39, -.066, -4], [3, 28, -.115, 8], [6, 27, -.155, -4], [5, 23, -.198, 4]]);
    grupo(.265, .9, [[6, 22, 0, 0], [3, 16, .03, -8]]); grupo(.755, .9, [[4, 21, 0, 0], [3, 15, -.028, 8]]);
    return hojas.join('') + flores.sort((a, b) => a[0] - b[0]).map(f => f[1]).join('');
  };
  /* Ramillete de la novia, centrado en 0,0 */
  I.ramillete = () => [[-24, 6, 60, -105, 0], [24, 6, 60, 105, 0], [0, 12, 62, 180, 1], [-14, 8, 56, -150, 2], [16, 8, 56, 150, 2], [-10, -4, 50, -40, 1], [10, -4, 50, 40, 0]].map(h => hoja(...h)).join('')
    + [[-20, 4, 17, 1], [21, 3, 17, 2], [0, -13, 16, 6], [-9, 17, 15, 3], [12, 18, 15, 0], [1, 4, 19, 0]].map(([x, y, r, k], i) => flor(x, y, r, k, i * 70)).join('');
  /* Ramo de esquina en un marco de 200x200, con el centro en 0,0 */
  I.ramo = (n, sem = 5) => {
    const q = I.semilla(sem * 977), m = (a, b) => a + q() * (b - a); let h = '';
    for (let i = 0; i < 9; i++) h += hoja(m(0, 26), m(0, 26), m(135, 185), 90 + i * 11.5 + m(-5, 5), i % 4 === 3 ? 2 : i % 2, i);
    const espejo = sem % 2, L = [[26, 104, 25, 5], [104, 30, 27, 3], [86, 74, 23, 6], [66, 98, 18, 3], [22, 62, 35, 2], [68, 20, 36, 1], [52, 58, 33, 4], [16, 16, 44, 0]];
    return h + L.map(([x, y, r, k], i) => flor(espejo ? x : y, espejo ? y : x, r, k, m(0, 360), i)).join('');
  };
}
