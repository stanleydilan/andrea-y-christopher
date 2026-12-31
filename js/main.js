/* Arranque: rellena textos, letras animadas, arco del inicio, toques y revelados. */
{
  const C = window.CONFIG;
  I.$$('[data-novio]').forEach(e => e.textContent = C.novios[e.dataset.novio]);
  document.title = `Boda de ${C.novios.join(' y ')}`;
  I.$('#aviso').hidden = !C.ejemplo;
  I.$('#arco').innerHTML = I.arco();

  // copas del árbol: racimos de flores
  const z = I.semilla(21);
  I.$('#arbol .copas').innerHTML = [[150, 150, 74], [82, 176, 58], [222, 172, 60], [112, 104, 60], [194, 100, 62], [152, 62, 54]].map(([x, y, r], i) => {
    let s = ''; for (let k = 0; k < 12; k++) { const a = z() * 6.28, d = Math.sqrt(z()) * r * .86; s += I.flor(Math.cos(a) * d, Math.sin(a) * d, 8 + z() * 9, 1 + k % 2, [0, 1, 0, 3][k % 4], z() * 360); }
    return `<g class="copa" data-p="translate(${x} ${y})" transform="translate(${x} ${y})"><circle r="${r}" fill="${['#ff9db2', '#f57f9b', '#ffb3c1', '#ff8fa6', '#ffc3cc', '#ffa9ba'][i]}"/>${s}</g>`;
  }).join('');

  // el mensaje se enciende palabra por palabra
  const men = I.$('#mensaje p'); men.innerHTML = ''; C.mensaje.split(' ').forEach(p => { const s = document.createElement('span'); if (p.includes('*')) s.className = 'g'; s.textContent = p.replace(/\*/g, ''); men.append(s, ' '); });
  const pal = [...men.children], mm = {};
  // títulos letra por letra
  I.$$('.letras').forEach(t => {
    const s = t.textContent; t.setAttribute('aria-label', s); t.textContent = ''; let n = 0;
    s.split(' ').forEach(p => { const w = document.createElement('span'); w.className = 'pal'; w.ariaHidden = 'true'; for (const l of p) { const c = document.createElement('span'); c.textContent = l; c.style.setProperty('--n', n++); w.append(c); } t.append(w, ' '); });
  });

  const hero = I.$('#inicio'), h = {}, arco = I.$('#marco'), txt = I.$('#rotulo'), colina = I.$('#colina'), des = I.$('.desliza'), par = I.$('#pareja');
  const S0 = () => I.S, hoja = I.$('#mensaje .fija');
  // los nombres se ajustan al hueco del arco, sean cortos o largos
  I.medidas.push(() => {
    const t = I.$('#nombres'), x = document.createElement('canvas').getContext('2d'); x.font = '700 100px Gwendolyn,cursive';
    const largo = Math.max(...C.novios.map(n => x.measureText(n).width)) / 100, hueco = Math.min(I.S.vw, I.S.vh / 2) * .6;
    t.style.fontSize = Math.min(hueco / largo, I.S.vh * .095, 120) + 'px';
  });
  I.medidas.push(() => { h.a = 0; h.h = hero.offsetHeight; mm.a = h.h - S0().vh; mm.h = I.$('#mensaje').offsetHeight; });
  I.ticks.push(S => {
    if (S.y < h.h) { // se atraviesa el arco de flores
      const p = I.progreso(h);
      arco.style.transform = `scale(${1 + p * p * 1.9 + p * .25})`; arco.style.opacity = 1 - I.suave((p - .72) / .28);
      txt.style.transform = `translate3d(0,${-p * 50}px,0) scale(${1 - p * .22})`; txt.style.opacity = 1 - I.suave((p - .3) / .35);
      if (p > 0) { par.classList.add('libre'); par.style.opacity = 1 - I.suave((p - .32) / .36); par.style.transform = `translate3d(0,${p * p * 60}%,0) scale(${1 + p * .25})`; }
      else { par.style.opacity = par.style.transform = ''; }
      des.style.opacity = 1 - I.lim(p * 5);
      colina.style.transform = `translate3d(0,${p * p * 112}%,0) scale(${1 + p * .3})`;
    }
    hoja.style.opacity = I.suave((S.y - mm.a + S.vh * .22) / (S.vh * .2));
    const q = 5 + (S.y - mm.a) / ((mm.h - S.vh) * .55) * pal.length;
    pal.forEach((e, i) => e.style.opacity = I.lim(q - i, .3, 1));
  });

  // aparición de bloques y bandadas al entrar
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25, rootMargin: '0px 0px -8% 0px' });
  I.$$('.r,.letras').forEach(e => io.observe(e));
  const vuelos = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && I.abierto) { I.fx.cruce(+e.target.dataset.aves); vuelos.unobserve(e.target); } }), { threshold: .3 });
  I.$$('[data-aves]').forEach(e => vuelos.observe(e));

  // tocar cualquier parte libre: pétalos de día, fuegos de noche
  let bajo = null;
  addEventListener('pointerdown', e => bajo = [e.clientX, e.clientY, e.target]);
  addEventListener('pointerup', e => {
    if (!I.abierto || !bajo || Math.hypot(e.clientX - bajo[0], e.clientY - bajo[1]) > 9 || bajo[2].closest?.('a,button,input,textarea,form,.moneda,#capilla')) return;
    I.S.fase > 3.5 ? I.fx.fuego(e.clientX, e.clientY) : (I.fx.petalos(e.clientX, e.clientY, 12), I.fx.bandada(1, e.clientX, e.clientY));
  });
  I.$('#otra').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  history.scrollRestoration = 'manual'; scrollTo(0, 0);
  I.iniciar();
}
