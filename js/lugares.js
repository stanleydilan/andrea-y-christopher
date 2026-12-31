/* Capilla que se abre, fiesta que se ilumina, itinerario, tendedero y regalo. */
{
  const C = window.CONFIG, ver = [];
  const mapa = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  for (const k of ['ceremonia', 'recepcion']) {
    const d = C[k], s = I.$('#' + k);
    I.$('h2', s).textContent = d.titulo; I.$('.lugar', s).textContent = d.lugar; I.$('.dir', s).textContent = d.direccion; I.$('.hora', s).textContent = d.hora; I.$('.mapa', s).href = mapa(d.mapa);
  }
  // bombillas de la fiesta
  const cuerdas = [[10, 96, 190, 150, 350, 82], [0, 150, 170, 196, 360, 138]], luces = [];
  I.$('#luces').innerHTML = cuerdas.map(([a, b, c, d, e, f], n) => {
    let s = `<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" fill="none" stroke="#4d1737" stroke-width="2"/>`;
    for (let i = 1; i < 9; i++) { const t = i / 9, u = 1 - t, x = u * u * a + 2 * u * t * c + t * t * e, y = u * u * b + 2 * u * t * d + t * t * f; s += `<g class="foco" transform="translate(${x} ${y})"><circle cy="9" r="20" fill="url(#brillo)" class="halo"/><path d="M-3 0H3V5H-3Z" fill="#4d1737"/><circle cy="10" r="6" fill="#fff0b8"/></g>`; }
    return s;
  }).join('');
  const focos = I.$$('.foco'), hojasP = I.$$('#capilla .hoja'), campana = I.$('#campana'), luz = I.$('#interior');
  const cap = I.$('#capilla'), fies = I.$('#fiesta'), pos = {};
  let golpe = 0;
  cap.onclick = () => { golpe = 1; I.musica.campana(); const r = campana.getBoundingClientRect(); I.fx.bandada(5, r.left + r.width / 2, r.top + 10, { crece: .4 }); };
  I.medidas.push(() => { pos.c = I.arriba(cap); pos.f = I.arriba(fies); pos.t = I.arriba(I.$('#ropa')); });
  const prendas = I.$$('.prenda'); let ang = 0, va = 0;
  I.ticks.push((S, dt) => {
    const p = I.suave((S.y + S.vh * .62 - pos.c) / (S.vh * .5));
    if (Math.abs(S.y - pos.c) < S.vh * 1.5) {
      hojasP.forEach((h, i) => h.setAttribute('transform', i ? `translate(196 0) scale(${1 - p * .78} 1) translate(-196 0)` : `translate(124 0) scale(${1 - p * .78} 1) translate(-124 0)`));
      luz.style.opacity = p; golpe = Math.max(0, golpe - dt / 3.5);
      campana.setAttribute('transform', `rotate(${Math.sin(S.t * 5) * (7 * p + 26 * golpe)} 160 92)`);
    }
    if (Math.abs(S.y - pos.f) < S.vh * 1.5) { const n = (S.y + S.vh * .72 - pos.f) / (S.vh * .5) * focos.length; focos.forEach((f, i) => f.classList.toggle('on', i < n)); }
    if (Math.abs(S.y - pos.t) < S.vh * 1.5) { // la ropa se mece con la velocidad del scroll
      va += (-ang * 38 - va * 2.4 + I.lim(S.v, -2600, 2600) * .11) * dt; ang = I.lim(ang + va * dt, -38, 38);
      prendas.forEach((e, i) => e.style.transform = `rotate(${ang * (i ? .85 : 1.1) + Math.sin(S.t * 1.4 + i) * 2}deg)`);
    }
  });

  const T = 'fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1"';
  const iconos = {
    anillos: `<circle ${T} cx="24" cy="38" r="15"/><circle ${T} cx="42" cy="38" r="15"/><path ${T} d="M42 23L36 16L39 10H46L49 16Z"/>`,
    copas: `<path ${T} d="M12 14L30 8C34 22 30 32 23 34C16 34 11 26 12 14M23 34L28 54M20 56L36 51"/><path ${T} d="M54 14L36 8C32 22 36 32 43 34C50 34 55 26 54 14M43 34L38 54M46 56L31 51"/>`,
    plato: `<circle ${T} cx="33" cy="33" r="16"/><circle ${T} cx="33" cy="33" r="9"/><path ${T} d="M8 12V24M4 12V20Q8 26 12 20V12M8 24V54M57 12C50 18 51 30 57 32V54V12"/>`,
    baile: `<circle ${T} cx="24" cy="12" r="6"/><circle ${T} cx="43" cy="14" r="6"/><path ${T} d="M24 18C18 28 24 34 24 38L18 56M24 38L30 55M25 24L43 26M43 20C46 30 42 34 40 38L33 56H58C54 48 50 42 45 36M43 26L54 14"/>`,
    disco: `<circle ${T} cx="33" cy="36" r="19"/><path ${T} d="M33 4V17M14 36H52M18 25H48M18 47H48M33 17C22 26 22 46 33 55C44 46 44 26 33 17"/>`,
  };
  I.$('#pasos').innerHTML = C.itinerario.map(() => `<li class="r"><svg viewBox="0 0 66 66" aria-hidden="true"></svg><i data-nudo=".5"></i><div><time></time><b></b></div></li>`).join('');
  I.$$('#pasos li').forEach((li, i) => { const [h, n, ic] = C.itinerario[i]; I.$('time', li).textContent = h; I.$('b', li).textContent = n; I.$('svg', li).innerHTML = iconos[ic] || iconos.anillos; I.$('i', li).dataset.nudo = i % 2 ? .485 : .515; });

  I.$('#vestimenta h2').textContent = C.vestimenta.titulo; I.$('#vestimenta p').textContent = C.vestimenta.texto;
  const caja = I.$('#caja'), nota = I.$('#notaRegalo'); I.$('#regalo h2').textContent = C.regalo.titulo; nota.textContent = C.regalo.texto;
  caja.onclick = () => {
    const si = caja.getAttribute('aria-expanded') !== 'true'; caja.setAttribute('aria-expanded', si); nota.classList.toggle('ver', si);
    if (si) { const r = caja.getBoundingClientRect(); I.fx.confeti(r.left + r.width / 2, r.top + r.height * .4, 50); I.fx.bandada(6, r.left + r.width / 2, r.top + r.height * .4); }
  };
}
