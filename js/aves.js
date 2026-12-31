/* Paloma: se dibuja una vez por fotograma de aleteo y luego se reutiliza. */
{
  const N = 20, T = 240, cuadros = [];
  const ala = (x, f, claro, medio, borde) => {
    const g = Math.max(-.8, f), hx = 14, hy = -7, rx = -15, ry = -1;
    const px = -20 - 10 * Math.abs(g), py = -6 - 66 * g, ex = 14 - 4 * g, ey = -8 - 40 * g;
    const plumas = 7, P = i => {
      const u = i / plumas;
      return [I.mez(px, rx, u) - Math.sin(u * 3.14) * 13 - (1 - u) * 4, I.mez(py, ry, u) + Math.sin(u * 3.14) * 4 * g];
    };
    x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(ex, ey, px, py);
    let [ax, ay] = [px, py];
    for (let i = 1; i <= plumas; i++) {
      const [bx, by] = P(i);
      x.quadraticCurveTo((ax + bx) / 2 - 9, (ay + by) / 2 - 1 * g, bx, by); ax = bx; ay = by;
      if (i < plumas) x.lineTo(bx + 4, by - 2 * g);
    }
    x.quadraticCurveTo(0, 4, hx, hy); x.closePath();
    const gr = x.createLinearGradient(hx, hy, px, py); gr.addColorStop(0, claro); gr.addColorStop(.6, claro); gr.addColorStop(1, medio);
    x.fillStyle = gr; x.fill(); x.strokeStyle = borde; x.lineWidth = .7; x.stroke();
    x.lineWidth = .8;
    for (let i = 1; i < plumas; i++) { const [bx, by] = P(i); x.beginPath(); x.moveTo(I.mez(bx, hx, .15), I.mez(by, hy, .15)); x.lineTo(I.mez(bx, hx, .55), I.mez(by, hy, .55)); x.stroke(); }
  };
  for (let k = 0; k < N; k++) {
    const c = document.createElement('canvas'); c.width = c.height = T;
    const x = c.getContext('2d'), w = k / N * Math.PI * 2, f = .25 + .75 * Math.sin(w), s = Math.sin(w) * 1.5;
    x.translate(T / 2, T / 2 + 10); x.scale(1.45, 1.45); x.lineJoin = 'round'; x.translate(0, s);
    x.save(); x.translate(7, -1); ala(x, f * .92, '#d9d3ea', '#c3bbdc', '#a79dc6'); x.restore();
    // cola en abanico
    for (let i = -2; i <= 2; i++) {
      x.save(); x.translate(-26, 2); x.rotate(i * .13 + .05); x.beginPath(); x.ellipse(-19, 0, 19, 4.6, 0, 0, 7);
      x.fillStyle = i % 2 ? '#ece8f6' : '#fff'; x.fill(); x.strokeStyle = '#c9c1de'; x.lineWidth = .6; x.stroke(); x.restore();
    }
    x.beginPath(); x.moveTo(43, -10); x.bezierCurveTo(40, -20, 27, -21, 21, -14); x.bezierCurveTo(8, -14, -14, -9, -32, 0);
    x.bezierCurveTo(-18, 14, 10, 17, 26, 4); x.bezierCurveTo(33, -2, 40, -4, 43, -10); x.closePath();
    const g = x.createLinearGradient(0, -20, 0, 15); g.addColorStop(0, '#fff'); g.addColorStop(.55, '#fdfaff'); g.addColorStop(1, '#cfc7e4');
    x.fillStyle = g; x.fill();
    x.beginPath(); x.moveTo(42, -13); x.lineTo(50, -9.5); x.lineTo(42, -8); x.closePath(); x.fillStyle = '#f0885f'; x.fill();
    x.beginPath(); x.arc(35.5, -13.5, 1.7, 0, 7); x.fillStyle = '#33102b'; x.fill();
    ala(x, f, '#fff', '#eae5f6', '#bfb6d8');
    cuadros.push(c);
  }
  /* fase: ciclos de aleteo; dir: 1 mira a la derecha, -1 a la izquierda */
  I.paloma = (x, px, py, tam, fase, dir = 1, giro = 0) => {
    const k = ((Math.floor(fase * N) % N) + N) % N;
    x.save(); x.translate(px, py); x.scale(dir, 1); x.rotate(giro);
    x.drawImage(cuadros[k], -tam / 2, -tam / 2, tam, tam); x.restore();
  };
}
