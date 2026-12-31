/* Toca el Aleluya de Händel (js/aleluya.js) con piano suave y coro, sintetizado sin archivos de audio. */
{
  const boton = I.$('#sonido'); let ctx, seco, sala, vocal, reloj, prox = 0, paso = 0, activa = false;
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // partitura (js/aleluya.js) repartida por semicorchea: pasos[i] = [[voz, nota, duración], ...]
  const FIN = 94 * 16, pasos = [], signos = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (const [voz, txt] of Object.entries(I.aleluya)) for (let i = 0, p = 0; i < txt.length; i += 2) {
    const d = signos.indexOf(txt[i + 1]); if (txt[i] !== '-') (pasos[p] ||= []).push([voz, 36 + signos.indexOf(txt[i]), d]); p += d;
  }
  const lento = p => p >= 91 * 16 + 12 ? 1.75 : 1; // el final se ensancha
  const semi = p => .165 * lento(p);
  const fuerza = c => c < 3 ? .8 : c < 32 ? 1 : c < 36 ? .6 : c < 41 ? 1 : c < 51 ? .8 : c < 67 ? .75 + (c - 51) * .017 : 1;
  const piano = (m, t, g, dura) => {
    const f = ctx.createBiquadFilter(), v = ctx.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(Math.min(4200, hz(m) * 5), t); f.frequency.exponentialRampToValueAtTime(Math.max(260, hz(m) * 1.4), t + dura * .7);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .014); v.gain.exponentialRampToValueAtTime(g * .38, t + .4); v.gain.exponentialRampToValueAtTime(.0001, t + dura);
    f.connect(v); v.connect(seco); v.connect(sala);
    for (const [mul, vol, tipo] of [[1, .8, 'triangle'], [2.002, .16, 'sine'], [3.005, .06, 'sine']]) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = tipo; o.frequency.value = hz(m) * mul; a.gain.value = vol; o.connect(a).connect(f); o.start(t); o.stop(t + dura + .05); }
  };
  const coro = (m, t, dura, g) => {
    const v = ctx.createGain(), fin = t + dura * .93; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .06); v.gain.setValueAtTime(g, Math.max(t + .07, fin - .03)); v.gain.linearRampToValueAtTime(0, fin + .16); v.connect(vocal);
    const vib = ctx.createOscillator(), va = ctx.createGain(); vib.frequency.value = 4.7 + Math.random() * .7; va.gain.setValueAtTime(0, t); va.gain.linearRampToValueAtTime(dura > .5 ? 9 : 2, t + .6); vib.connect(va); vib.start(t); vib.stop(fin + .2);
    for (const des of [-8, 7]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = des + Math.random() * 3; va.connect(o.detune); o.connect(v); o.start(t); o.stop(fin + .2); }
  };
  const nivel = { soprano: [.105, .03], contralto: [.05, .022], tenor: [.05, .024], bajo: [.085, .032] }; // [piano, coro]
  const programar = () => {
    if (prox < ctx.currentTime) prox = ctx.currentTime + .08;
    while (prox < ctx.currentTime + .8) {
      const f = fuerza(paso >> 4), T = semi(paso);
      for (const [voz, m, d] of pasos[paso] || []) {
        const [p, c] = nivel[voz] || [.1, 0], dura = d * T; piano(m, prox + Math.random() * .008, p * f, Math.max(.9, Math.min(4, dura * 1.6)));
        if (c) coro(m, prox, dura, c * f);
      }
      prox += T; if (++paso >= FIN) { paso = 0; prox += 3.5; } // pausa y vuelve a empezar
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
    // coro: la garganta canta una "a" (tres resonancias) y casi todo pasa por la sala
    vocal = ctx.createGain(); const boca = ctx.createGain(), cerca = ctx.createGain(); cerca.gain.value = .55;
    for (const [tipo, fr, q, g] of [['lowpass', 520, .5, .55], ['bandpass', 720, 4, .9], ['bandpass', 1150, 6, .5], ['bandpass', 2700, 8, .14]]) { const b = ctx.createBiquadFilter(), a = ctx.createGain(); b.type = tipo; b.frequency.value = fr; b.Q.value = q; a.gain.value = g; vocal.connect(b).connect(a).connect(boca); }
    boca.connect(sala); boca.connect(cerca).connect(fin);
  };
  I.musica = {
    empezar() { try { crear(); if (ctx) { boton.hidden = false; poner(true); } } catch { /* sin audio la invitación sigue igual */ } },
    campana() { if (activa) [69, 74].forEach((m, i) => piano(m, ctx.currentTime + i * .05, .07, 4)); }, // solo al tocar la capilla
  };
  boton.onclick = () => { crear(); if (ctx) poner(!activa); };
  document.addEventListener('visibilitychange', () => { if (ctx && activa) document.hidden ? (clearInterval(reloj), ctx.suspend()) : poner(true); });
}
