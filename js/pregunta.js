/* La pedida en el columpio de Puertecillo: ella mira el mar de espaldas, él se arrodilla, ella se da vuelta y dice que sí. */
{
  const sec = I.$('#pregunta'), m = {}, z = I.semilla(63), al = (a, b) => a + z() * (b - a);
  // cerros con pinos: recibe la línea del cerro y planta árboles sobre ella
  const pinos = (n, x0, x1, f, c) => Array.from({ length: n }, (_, i) => { const x = I.mez(x0, x1, i / n) + al(-3, 3), y = f(x) + 3, h = al(11, 23); return `<path d="M${x} ${y - h}L${x + h * .27} ${y}H${x - h * .27}Z" fill="${c[i % 2]}"/>`; }).join('');
  const matas = (n, x0, x1, f, c) => Array.from({ length: n }, (_, i) => { const x = al(x0, x1), y = f(x) + al(8, 120); return `<ellipse cx="${x}" cy="${y}" rx="${al(6, 15)}" ry="${al(3, 7)}" fill="${c[i % c.length]}"/>`; }).join('');
  const izqL = x => 60 + (x / 205) ** 1.5 * 118, derL = x => 52 + ((400 - x) / 215) ** 1.5 * 126, izqC = x => 128 + (x / 250) ** 1.4 * 82, derC = x => 118 + ((400 - x) / 240) ** 1.4 * 92;
  const cerro = (f, x0, x1) => { let d = `M${x0} 300`; for (let i = 0; i <= 20; i++) { const x = I.mez(x0, x1, i / 20); d += `L${x.toFixed(1)} ${(f(x) + Math.sin(x * .16) * 2.4).toFixed(1)}`; } return d + `L${x1} 300Z`; };
  const pasto = Array.from({ length: 120 }, (_, i) => { const x = i * 3.4 - 4 + al(-2, 2), h = al(34, 96) * (.62 + .5 * Math.abs(x - 200) / 200), k = al(-14, 14); return `<path d="M${x} 130Q${x + k * .2} ${130 - h * .6} ${x + k} ${130 - h}" stroke="${['#d9b36c', '#c79a55', '#e8cc8c', '#b48a4d'][i % 4]}" stroke-width="${al(1.2, 2.6).toFixed(1)}"/>${i % 11 === 4 ? `<ellipse cx="${x + k}" cy="${130 - h}" rx="3.6" ry="13" transform="rotate(${k * 1.6} ${x + k} ${130 - h})" fill="#f6e7c6"/>` : ''}`; }).join('');
  const tablas = Array.from({ length: 11 }, (_, i) => { const a = i / 11, b = (i + 1) / 11, y = 452 + a * a * 40 + a * 62, w = 452 + b * b * 40 + b * 62, e = u => [118 - u * 86, 296 + u * 76]; const [l, r] = e((y - 452) / 102), [l2, r2] = e((w - 452) / 102); return `<path d="M${l} ${y}H${r}L${r2} ${w - 1.6}H${l2}Z" fill="${['#a98463', '#9c7858', '#b48f6c'][i % 3]}"/>`; }).join('');
  I.$('.fija', sec).innerHTML = `
  <svg class="mar" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="agua" x2="0" y2="1"><stop stop-color="#8fc3da"/><stop offset="1" stop-color="#4f93b3"/></linearGradient></defs><path d="M0 92H400V300H0Z" fill="url(#agua)"/><g class="olas" stroke="#fff" stroke-linecap="round"><path d="M150 112H196M214 124H262M170 138H214M205 156H244M188 176H222" stroke-width="1.6" opacity=".7"/></g>
    <path d="${cerro(izqL, 0, 205)}" fill="#8fb39a"/><path d="${cerro(derL, 400, 185)}" fill="#7fa68f"/>${pinos(17, 0, 112, izqL, ['#5f8a76', '#527d6a'])}${pinos(18, 400, 268, derL, ['#527d6a', '#476f5f'])}
    <path d="${cerro(izqC, 0, 250)}" fill="#6f9a72"/>${matas(24, 0, 170, izqC, ['#83ab7c', '#5d8763', '#a9b46f'])}<path d="${cerro(derC, 400, 160)}" fill="#5f8c69"/>${matas(26, 230, 400, derC, ['#77a276', '#517c5b', '#c2b860'])}</svg>
  <i class="suelo"></i>
  <svg id="columpio" viewBox="0 0 400 560" role="img" aria-label="Christopher se arrodilla frente a Andrea junto al columpio de Puertecillo">
    <path d="M40 500Q190 446 372 486L400 560H0Z" fill="#c9a765"/><path d="M286 470L300 540H312L300 470ZM112 470L70 556H84L124 470Z" fill="#5d4030"/>
    <path d="M58 112L84 508H106L86 112Z" fill="#5b3b2c"/><path d="M76 112L98 508H106L86 112Z" fill="#432a20"/>
    <path d="M308 96L320 514H342L338 96Z" fill="#5b3b2c"/><path d="M328 96L336 514H342L338 96Z" fill="#432a20"/>
    ${tablas}
    <g class="cuerdas"><path d="M166 104V448M256 98V448" stroke="#6d6258" stroke-width="2.6"/><path d="M166 104V448M256 98V448" stroke="#d8cbb8" stroke-width="1" stroke-dasharray="4 4"/>
      <g class="espalda"><path d="M-9 4L-10 46M9 4L10 46" stroke="#251c28" stroke-width="14" stroke-linecap="round"/><path d="M-19 45H-3V54H-19ZM3 45H19V54H3Z" fill="#fff"/></g>
      <path d="M154 446H268V457H154Z" fill="#8a5e40"/><path d="M154 454H268V457H154Z" fill="#603d2a"/>
      <g class="espalda"><path d="M-17-52Q0-60 17-52L24 2L27 22Q0 30-27 22L-24 2Z" fill="#632438"/><path d="M4-30L6 26Q18 25 27 22L24 2L19-40Z" fill="#481627"/><path d="M-22-6Q0 0 22-6" fill="none" stroke="#481627" stroke-width="2.5"/>
        <path d="M-15-46L-33-30L-44-60M15-46L33-30L44-60" fill="none" stroke="#6d2a41" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-45" cy="-66" r="5.4" fill="#f3c3a4"/><circle cx="45" cy="-66" r="5.4" fill="#f3c3a4"/>
        <g transform="translate(0 -82) scale(.58)">${I.nucaA}</g></g></g>
    <g transform="rotate(-4 200 88)"><path d="M28 62H372V112H28Z" fill="#bd8f5f"/><path d="M28 62H372V70H28Z" fill="#d9ae7a"/><path d="M28 104H372V112H28Z" fill="#7b5536"/><path d="M44 80H120M270 98H352M190 75H250M80 99H150" stroke="#a57a4c" stroke-width="1.5"/><text x="200" y="96" text-anchor="middle" textLength="308" lengthAdjust="spacingAndGlyphs" font-family="Figtree,sans-serif" font-weight="700" font-size="23" fill="#3d2417">PURA VIDA · PUERTECILLO</text></g>
    <g id="andrea" transform="translate(238 500)"><g class="cuerpoA"><g transform="translate(0 -152) scale(.58)">${I.melena}</g>
      <path d="M-15-84H17L18-8H4L1-62L-2-8H-16Z" fill="#251c28"/><path d="M-24-7Q-22-13-14-12H-1V0H-25ZM0-7Q4-13 10-12H19V0H0Z" fill="#fff"/><path d="M-25-2H-1V1H-25ZM0-2H19V1H0Z" fill="#d9cfd3"/>
      <path d="M-15-126Q0-133 16-126L18-78H-16Z" fill="#efe5df"/><path d="M-15-126C-24-122-24-108-23-90L-25-36H-11L-9-122ZM16-126C27-122 27-108 26-90L30-34H12L9-124Z" fill="#632438"/><path d="M20-122C27-118 27-104 26-90L30-34H22Z" fill="#481627"/>
      <g transform="translate(0 -152) scale(.58)">${I.cabezaA(-1, true)}</g><path d="M-10-131Q0-124 10-131L12-119Q0-112-12-119Z" fill="#e4d9d4"/><path d="M0-118V-92" stroke="#b9aeb0" stroke-width="1.4"/><circle cy="-89" r="2.6" fill="none" stroke="#9d9296" stroke-width="1.3"/>
      <g class="brazoR"><path d="M20-116L36-96L31-134" fill="none" stroke="#54202f" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30.5" cy="-139" r="5" fill="#f3c3a4"/></g>
      <g class="brazoA" transform="translate(-16 -116)"><path d="M0 0V38" stroke="#75304a" stroke-width="11.5" stroke-linecap="round"/><circle cy="46" r="5.2" fill="#f3c3a4"/></g></g></g>
    <g id="chris"><g class="pAtras"><path d="M0 0V44" stroke="#2c3040" stroke-width="19" stroke-linecap="round"/><g class="cAtras"><path d="M0 0V38" stroke="#2c3040" stroke-width="15" stroke-linecap="round"/><path d="M-8 38H9Q19 41 19 49H-8Z" fill="#1c1a22"/><path d="M-9 47H19V51H-9Z" fill="#fff"/></g></g>
      <g class="pFrente"><path d="M0 0V44" stroke="#3b4156" stroke-width="20" stroke-linecap="round"/><g class="cFrente"><path d="M0 0V38" stroke="#3b4156" stroke-width="16" stroke-linecap="round"/><path d="M-8 38H9Q19 41 19 49H-8Z" fill="#26232c"/><path d="M-9 47H19V51H-9Z" fill="#fff"/></g></g>
      <path d="M-24 8C-32-22-31-58-16-70Q4-80 20-69C31-48 30-18 23 10Q0 18-24 8Z" fill="#24212d"/><path d="M-24 8C-32-22-31-58-16-70Q-8-75-2-75C-16-50-16-20-12 13Z" fill="#17151e"/><path d="M-15-66C-20-78-6-86 8-80C16-76 16-68 8-66Z" fill="#33303e"/>
      <path d="M-6-82H12V-68H-6Z" fill="#cf9270"/><g transform="translate(4 -98) scale(.6)">${I.cabezaC(1)}</g><path d="M-13-68Q3-60 17-69L16-62Q2-54-14-60Z" fill="#33303e"/>
      <g class="brazoC" transform="translate(3 -61)"><path d="M0 0V40" stroke="#33303e" stroke-width="13" stroke-linecap="round"/><circle cy="49" r="5.6" fill="#e2a984"/><g class="estuche" transform="translate(-3 57) rotate(90)"><path d="M-9-8H7V2H-9Z" fill="#b30f38"/><path class="tapaE" d="M-9-8H7V-15Q-1-19-9-15Z" fill="#d42a52"/><g class="anillo"><circle cx="-1" cy="-13" r="4.5" fill="none" stroke="#ffc94d" stroke-width="1.8"/><path d="M-1-24L3-20L-1-15L-5-20Z" fill="#e9fbff" stroke="#8fd3e8" stroke-width=".8"/></g></g></g></g>
    <g class="destello" stroke="#fffbe0" stroke-width="2.6" stroke-linecap="round"><path d="M0-13V-23M0 13V23M-13 0H-23M13 0H23M-9-9L-15-15M9-9L15-15M-9 9L-15 15M9 9L15 15"/></g>
  </svg>
  <svg class="pasto" viewBox="0 0 400 130" preserveAspectRatio="none" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M0 100Q200 78 400 100V130H0Z" fill="#b48a4d"/>${pasto}</svg>
  <i class="niebla n1"></i><i class="niebla n2"></i><i class="niebla n3"></i>
  <div class="frases"><h2 class="frase">Un día, en <em>Puertecillo</em></h2><h2 class="frase">mientras ella <em>miraba el mar</em></h2><h2 class="frase">se dio vuelta y <em>ahí estaba él</em></h2><h2 class="frase">y le dijo <em>que sí</em></h2></div>`;

  const $ = s => I.$(s, sec), chris = $('#chris'), pA = $('.pAtras'), cA = $('.cAtras'), pF = $('.pFrente'), cF = $('.cFrente'), bC = $('.brazoC'), bA = $('.brazoA'), cu = $('.cuerdas');
  const tapa = $('.tapaE'), anillo = $('.anillo'), des = $('.destello'), est = $('.estuche'), cuA = $('.cuerpoA'), andrea = $('#andrea'), espaldas = I.$$('.espalda', sec), col = $('#columpio'), mar = $('.mar'), pas = $('.pasto'), olas = $('.olas'), nieblas = I.$$('.niebla', sec), frases = I.$$('.frase', sec);
  let dicho = false; const rot = (e, x, y, g) => e.setAttribute('transform', `translate(${x} ${y}) rotate(${g.toFixed(1)})`);
  I.medidas.push(() => { m.a = I.arriba(sec); m.h = sec.offsetHeight; });
  I.ticks.push(S => {
    if (S.y < m.a - S.vh || S.y > m.a + m.h) return;
    const p = I.progreso(m), k = I.suave((p - .25) / .16), abre = I.suave((p - .44) / .08), gira = I.suave((p - .54) / .13), si = I.suave((p - .78) / .1), entra = I.suave(p / .22);
    const paso = Math.sin(entra * 12) * (entra < 1 ? 1 : 0), g = k * 88;
    const hx = I.mez(56, 123, entra), hy = 500 - 51 - 44 * Math.cos(g * Math.PI / 180) + 2 * k;
    chris.setAttribute('transform', `translate(${hx} ${hy})`);
    rot(pF, 3, 0, -g + paso * 20); rot(cF, 0, 44, g); rot(pA, -3, 0, k * 5 - paso * 20); rot(cA, 0, 44, k * 82);
    const br = I.mez(paso * 16, -84, I.suave((p - .3) / .13)); rot(bC, 3, -61, br); est.style.opacity = I.lim((p - .3) * 14); est.setAttribute('transform', `translate(-3 57) rotate(${-br})`);
    tapa.setAttribute('transform', `rotate(${-abre * 105} -9 -8)`); anillo.style.opacity = abre;
    // ella se lleva la mano a la boca y luego la extiende
    rot(bA, -16, -116, I.mez(I.mez(6, 152, I.suave((p - .62) / .06)), 62, si)); const vuelta = I.lim(gira * 2 - 1); andrea.setAttribute('transform', `translate(${I.mez(214, 238, gira)} 500) scale(${Math.max(.01, Math.sin(vuelta * 1.571)).toFixed(3)} 1)`); andrea.style.opacity = gira > .5 ? 1 : 0;
    espaldas.forEach(e => { e.setAttribute('transform', `translate(211 ${446 - I.lim(gira * 2) * 12}) scale(${Math.max(.01, Math.cos(I.lim(gira * 2) * 1.571)).toFixed(3)} 1)`); e.style.opacity = gira > .5 ? 0 : 1; });
    cuA.setAttribute('transform', `rotate(${(Math.sin(S.t * 1.6) * .8 - si * 2).toFixed(2)})`);
    const brillo = abre * (1 - si * .4), r = br * Math.PI / 180; des.style.opacity = brillo * (.65 + .35 * Math.sin(S.t * 6));
    des.setAttribute('transform', `translate(${hx + 3 - Math.sin(r) * 52} ${hy - 80 + Math.cos(r) * 52}) rotate(${S.t * 30 % 360}) scale(${.6 + .4 * abre})`);
    cu.setAttribute('transform', `rotate(${(Math.sin(S.t * 1.3) * I.mez(2.6, 1, gira)).toFixed(2)} 211 100)`);
    olas.setAttribute('transform', `translate(${Math.sin(S.t * .6) * 7} ${Math.sin(S.t * .9) * 2})`);
    mar.style.transform = `scale(${1.02 + p * .07})`; col.style.transform = `translateX(-50%) scale(${.94 + p * .06 + si * .03})`; pas.style.transform = `translate3d(0,${p * 12}%,0) skewX(${Math.sin(S.t * 1.1) * 2}deg) scale(1.06)`;
    nieblas.forEach((n, i) => { const v = I.suave((p - i * .02) / .3); n.style.transform = `translate3d(${(i % 2 ? 1 : -1) * (v * 95 + Math.sin(S.t * .4 + i) * 3)}%,0,0)`; n.style.opacity = 1 - v * .85; });
    frases.forEach((f, i) => { const [a, b] = [[-1, .21], [.25, .5], [.55, .75], [.79, 9]][i], v = I.suave((p - a) / .04) * (1 - I.suave((p - b + .04) / .04)); f.style.opacity = v; f.style.transform = `translateY(${(1 - v) * (p < a + .04 ? 26 : -26)}px)`; });
    if (si > .6 && !dicho) { dicho = true; const b = col.getBoundingClientRect(); I.fx.petalos(b.left + b.width * .5, b.top + b.height * .72, 40); I.fx.confeti(b.left + b.width * .5, b.top + b.height * .74, 40); I.fx.bandada(6, b.left + b.width * .8, b.top + b.height * .7, { a0: -1.2, a1: -.3 }) }
    if (p < .7) dicho = false;
  });
}
