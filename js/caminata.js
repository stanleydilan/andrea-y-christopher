/* Escena de los dos caminos: el scroll hace caminar a los novios hasta encontrarse. */
{
  const sec = I.$('#caminos'), m = {};
  const el = I.$('#ella'), eln = I.$('#el'), hilo = I.$('#lazo'), hiloS = I.$('#lazo2'), esc = I.$('#escena');
  const p1 = I.$('.pierna1', eln), p2 = I.$('.pierna2', eln), brazo = I.$('.brazo', eln), falda = I.$('.falda', el), velo = I.$('.velo', el), brazoE = I.$('.brazoE', el);
  const frases = I.$$('#caminos .frase'), copas = [], capas = I.$$('#caminos .loma');
  let floreo = false, lista = copas;
  I.medidas.push(() => { lista = I.$$('#arbol .copa'); m.a = I.arriba(sec); m.h = sec.offsetHeight; hilo.parentNode.setAttribute('viewBox', `0 0 ${I.S.vw} ${I.S.vh}`); });
  I.ticks.push(S => {
    if (S.y < m.a - S.vh || S.y > m.a + m.h) return;
    const p = I.progreso(m), a = I.lim(p / .74), q = I.suave((p - .74) / .16), W = S.vw, H = S.vh;
    const alto = Math.min(H * .3, W * .62), sep = Math.min(W, 900);
    const d = I.mez(sep * .5 + 30, alto * .25, 1 - (1 - a) ** 1.25), k = I.mez(.62, 1, a);
    const u = (W / 2 - d + W * .12) / (W * 1.24), base = H * (.79 + .27 * (101 * ((1 - u) ** 3 + u ** 3) + 59 * 3 * u * (1 - u)) / 200), pasos = a * 11 * Math.PI, anda = a > 0 && a < 1 ? 1 : 0;
    const giro = Math.sin(pasos) * 25 * anda, bote = Math.abs(Math.sin(pasos)) * 4 * anda;
    eln.style.height = el.style.height = alto + 'px';
    eln.style.transform = `translate3d(${W / 2 - d}px,${base - alto - bote}px,0) translateX(-50%) scale(${k}) rotate(${q * 3}deg)`;
    el.style.transform = `translate3d(${W / 2 + d}px,${base - alto - bote * .6}px,0) translateX(-50%) scale(${-k},${k}) rotate(${q * 3}deg)`;
    p1.setAttribute('transform', `translate(56 152) rotate(${giro})`); p2.setAttribute('transform', `translate(66 152) rotate(${-giro})`);
    brazo.setAttribute('transform', `translate(60 76) rotate(${I.mez(giro * .8, -62, q)})`);
    brazoE.setAttribute('transform', `translate(66 76) rotate(${I.mez(-38 + giro * .15, -62, q)})`);
    falda.setAttribute('transform', `skewX(${Math.sin(pasos) * 3.5 * anda})`); velo.setAttribute('transform', `skewX(${8 * anda + Math.sin(S.t * 2) * 2.5})`);
    // hilo entre las manos: cuelga, se acorta y al final dibuja un corazón
    const my = base - alto * .52 * k, x1 = W / 2 - d + alto * .13 * k, x2 = W / 2 + d - alto * .13 * k, hang = I.mez(alto * .55, 6, a) * (1 - q);
    let D;
    if (q < .05) D = `M${x1} ${my} C${I.mez(x1, x2, .3)} ${my + hang + Math.sin(S.t * 2) * 5} ${I.mez(x1, x2, .7)} ${my + hang} ${x2} ${my}`;
    else {
      const R = alto * .27 * q, cy = base - alto * 1.3, c = W / 2; D = `M${c} ${my} L${c} ${cy + R}`;
      for (let i = 0; i <= 40; i++) { const t = Math.PI + i / 40 * 6.283 * q; D += `L${(c + Math.sin(t) ** 3 * R).toFixed(1)} ${(cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 * R).toFixed(1)}`; }
    }
    hilo.setAttribute('d', D); hiloS.setAttribute('d', D);
    capas.forEach((c, i) => c.style.transform = `translate3d(${(a - .5) * -[14, 34, 0][i]}px,${(1 - a) * [10, 22, 0][i]}px,0)`);
    lista.forEach((c, i) => c.setAttribute('transform', c.dataset.p + ` scale(${I.suave((p - .2 - i * .05) / .34).toFixed(3)})`));
    esc.style.transform = `scale(${1 + .07 * q})`;
    frases.forEach((f, i) => { const c = [.13, .43, .86][i], v = i === 2 ? I.suave((p - .74) / .08) : 1 - I.suave((Math.abs(p - c) - .1) / .045); f.style.opacity = v; f.style.transform = `translateY(${(1 - v) * (p < c ? 26 : -26)}px)`; });
    if (q > .6 && !floreo) { floreo = true; I.fx.petalos(W / 2, H * .42, 46); I.fx.bandada(6, W / 2, H * .5); }
    if (p < .6) floreo = false;
  });
}
