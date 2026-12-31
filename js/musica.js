/* Toca el Canon de Pachelbel (js/canon.js) con piano suave y cuerdas de fondo, sintetizado sin archivos de audio. */
{
  const boton = I.$('#sonido'); let ctx, seco, sala, reloj, prox = 0, paso = 0, activa = false;
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const T = .115, BLOQUE = 64, signos = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'; // T: duración de una fusa
  const bajo = [50, 45, 47, 42, 43, 38, 43, 45], acordes = [[62, 66, 69], [61, 64, 69], [59, 62, 66], [57, 61, 66], [59, 62, 67], [57, 62, 66], [59, 62, 67], [61, 64, 69]];
  // js/canon.js repartido por fusa: pasos[i] = [[nota, duración], ...]
  const pasos = [];
  I.canon.forEach((txt, v) => { for (let i = 0, p = v * BLOQUE; i < txt.length; i += 2) { const d = signos.indexOf(txt[i + 1]); if (txt[i] !== '-') (pasos[p] ||= []).push([48 + signos.indexOf(txt[i]), d]); p += d; } });
  const FIN = (I.canon.length + 1) * BLOQUE; // una vuelta de bajo solo y luego las variaciones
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
      const pulso = paso % 8 ? -1 : paso % BLOQUE / 8, vuelta = Math.floor(paso / BLOQUE), h = Math.random() * .01;
      if (paso === FIN) { // acorde final, pausa y vuelve a empezar
        [38, 50, 57, 62, 66, 74].forEach((m, i) => piano(m, prox + i * .07, .1, 6)); [50, 57, 62, 66].forEach(m => coro(m, prox, 3.4, .014));
        paso = 0; prox += 7; continue;
      }
      if (pulso >= 0) {
        piano(bajo[pulso], prox, .15, 2.4); coro(bajo[pulso], prox, T * 8, .016);
        const ac = acordes[pulso]; if (vuelta < 3) ac.forEach((m, i) => piano(m, prox + (i + 1) * T * 2, .05, 2)); // arpegio mientras entran las voces
        if (vuelta < 4) ac.forEach(m => coro(m, prox, T * 8, .008)); // después las tres voces ya llenan la armonía
      }
      // canon: la misma melodía a tres voces, cada una entra dos compases después
      [[.14, 0], [.05, .012], [.036, .01]].forEach(([p, c], voz) => {
        const q = paso - BLOQUE * (1 + voz); if (q < 0) return;
        for (const [m, d] of pasos[q] || []) { piano(m, prox + h, d < 4 ? p * .72 : p, Math.max(1, Math.min(3, d * T * 1.8))); if (c && d >= 4) coro(m, prox, d * T, c); }
      });
      prox += T * (paso > FIN - 24 ? 1.3 : 1); paso++;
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
    campana() { if (activa) [69, 74].forEach((m, i) => piano(m, ctx.currentTime + i * .05, .07, 4)); }, // solo al tocar la capilla
  };
  boton.onclick = () => { crear(); if (ctx) poner(!activa); };
  document.addEventListener('visibilitychange', () => { if (ctx && activa) document.hidden ? (clearInterval(reloj), ctx.suspend()) : poner(true); });
}
