/* Flores dibujadas en SVG: las sencillas del árbol. */
{
  const petalos = (n, d, rx, ry, c, g = 0) => Array.from({ length: n }, (_, i) =>
    `<ellipse cx="0" cy="${-d}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${i * 360 / n + g})"/>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="f0" viewBox="-50 -50 100 100">${petalos(6, 25, 19, 23, 'var(--b)')}${petalos(6, 18, 15, 19, 'var(--a)', 30)}${petalos(5, 10, 11, 13, 'var(--b)', 10)}
    ${petalos(4, 5, 8, 9, 'var(--a)', 40)}<path d="M-5 1C-5-6 5-7 6 0C6 6-2 7-3 2C-3-1 2-2 3 1" fill="none" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/></symbol>
  <symbol id="f1" viewBox="-50 -50 100 100">${petalos(5, 24, 17, 23, 'var(--a)')}${petalos(5, 13, 4, 12, 'var(--b)')}<circle r="8" fill="#ffc94d"/><circle r="4" fill="#e8912d"/></symbol>
  <symbol id="f2" viewBox="-50 -50 100 100">${petalos(12, 28, 7, 19, 'var(--a)')}${petalos(12, 20, 5, 15, 'var(--b)', 15)}<circle r="9" fill="var(--c)"/></symbol>
  </defs></svg>`);

  const tonos = [['#fff6f3', '#ffd9dc', '#d9476b'], ['#ff8fa6', '#e85b80', '#8f1238'], ['#e2264f', '#b80f3c', '#6d0625'], ['#ffc2a3', '#ff9b7d', '#c44a33'], ['#e9c4f0', '#c994d8', '#7c3b93']];
  I.flor = (x, y, r, tipo, tono, giro = 0, i = 0) => {
    const [a, b, c] = tonos[tono];
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro | 0})"><use class="brote" href="#f${tipo}" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" style="--a:${a};--b:${b};--c:${c};--i:${i}"/></g>`;
  };
}
