/* Música original de esta invitación: balada lenta en 6/8, piano suave y coro de fondo, sintetizada sin archivos. */
{
  const boton = I.$('#sonido'); let ctx, seco, sala, reloj, prox = 0, paso = 0, activa = false;
  const T = .37; // duración de una corchea
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // [bajo, notas del acorde] por compás
  const G = [43, [55, 59, 62]], Gb = [47, [55, 59, 62]], Em = [40, [55, 59, 64]], C = [48, [55, 60, 64]], D = [50, [54, 57, 62]], Am = [45, [57, 60, 64]], Bm = [47, [54, 59, 62]];
  const compases = [G, Em, C, D, Gb, C, Am, D, Em, Bm, C, G, Am, Gb, C, D];
  // melodía: [nota, corcheas]
  const voz = [
    [[71, 2], [74, 1], [74, 3]], [[76, 2], [74, 1], [71, 3]], [[67, 2], [69, 1], [72, 3]], [[71, 2], [69, 4]],
    [[74, 2], [76, 1], [79, 3]], [[76, 2], [74, 1], [72, 3]], [[71, 1], [72, 1], [74, 1], [72, 2], [69, 1]], [[69, 6]],
    [[79, 3], [78, 2], [76, 1]], [[78, 2], [74, 1], [71, 3]], [[76, 3], [74, 2], [72, 1]], [[74, 6]],
    [[72, 2], [76, 1], [81, 3]], [[79, 2], [74, 1], [71, 3]], [[72, 1], [74, 1], [76, 1], [74, 2], [69, 1]], [[69, 3], [66, 3]]];
  const piano = (m, t, g, dura) => {
    const f = ctx.createBiquadFilter(), v = ctx.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(Math.min(4200, hz(m) * 5), t); f.frequency.exponentialRampToValueAtTime(Math.max(260, hz(m) * 1.4), t + dura * .7);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .014); v.gain.exponentialRampToValueAtTime(g * .38, t + .4); v.gain.exponentialRampToValueAtTime(.0001, t + dura);
    f.connect(v); v.connect(seco); v.connect(sala);
    for (const [mul, vol, tipo] of [[1, .8, 'triangle'], [2.002, .16, 'sine'], [3.005, .06, 'sine']]) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = tipo; o.frequency.value = hz(m) * mul; a.gain.value = vol; o.connect(a).connect(f); o.start(t); o.stop(t + dura + .05); }
  };
  const coro = (m, t, dura, g) => {
    const f = ctx.createBiquadFilter(), v = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 850;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + dura * .35); v.gain.linearRampToValueAtTime(g * .8, t + dura * .7); v.gain.linearRampToValueAtTime(0, t + dura * 1.25); f.connect(v).connect(sala);
    for (const des of [-7, 6]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = des; o.connect(f); o.start(t); o.stop(t + dura * 1.3); }
  };
  const programar = () => {
    if (prox < ctx.currentTime) prox = ctx.currentTime + .08;
    while (prox < ctx.currentTime + .8) {
      const n = Math.floor(paso / 6), c = n % 16, s = paso % 6, [b, ac] = compases[c], entrada = n < 2; // los dos primeros compases van sin melodía
      const h = Math.random() * .014;
      if (!s) { piano(b, prox, .17, 3.6); ac.forEach(m => coro(m + (n >= 16 ? 12 : 0), prox, T * 6, n < 8 ? .012 : .02)); }
      else piano([0, ac[0], ac[1], ac[2], ac[1], ac[0]][s], prox + h, s === 3 ? .075 : .058, 2);
      if (!entrada && !s) { let t = 0; for (const [m, d] of voz[c]) { piano(m, prox + t * T + .012, .15, Math.max(1.8, d * T * 1.7)); t += d; } }
      prox += T * (c % 8 === 7 && s > 3 ? 1.09 : 1); paso++; // respira al final de cada frase
    }
  };
  const poner = si => {
    activa = si; clearInterval(reloj); boton.setAttribute('aria-pressed', si); boton.setAttribute('aria-label', si ? 'Silenciar música' : 'Activar música');
    if (si) { ctx.resume(); programar(); reloj = setInterval(programar, 250); } else ctx?.suspend();
  };
  const crear = () => {
    if (ctx) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ctx = new A(); const fin = ctx.createDynamicsCompressor(), vol = ctx.createGain(); fin.threshold.value = -14; fin.ratio.value = 4; vol.gain.value = 2.1; fin.connect(vol).connect(ctx.destination);
    seco = ctx.createGain(); seco.gain.value = .8; seco.connect(fin);
    // sala: eco largo y suave, hecho con ruido que se apaga
    const L = ctx.sampleRate * 2.6 | 0, imp = ctx.createBuffer(2, L, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = imp.getChannelData(c); let p = 0; for (let i = 0; i < L; i++) { p += ((Math.random() * 2 - 1) - p) * .35; d[i] = p * (1 - i / L) ** 3; } }
    const conv = ctx.createConvolver(), r = ctx.createGain(); conv.buffer = imp; r.gain.value = .6; sala = ctx.createGain(); sala.connect(conv).connect(r).connect(fin);
  };
  I.musica = {
    empezar() { try { crear(); if (ctx) { boton.hidden = false; poner(true); } } catch { /* sin audio la invitación sigue igual */ } },
    campana() { if (activa) [67, 74].forEach((m, i) => piano(m, ctx.currentTime + i * .05, .07, 4)); }, // solo al tocar la capilla
  };
  boton.onclick = () => { crear(); if (ctx) poner(!activa); };
  document.addEventListener('visibilitychange', () => { if (ctx && activa) document.hidden ? (clearInterval(reloj), ctx.suspend()) : poner(true); });
}
