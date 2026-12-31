/* Raspar para descubrir la fecha, cuenta regresiva y enlace de calendario. */
{
  const C = window.CONFIG, F = new Date(C.fecha), zona = C.fecha.match(/([+-])(\d\d):(\d\d)$/);
  const local = zona ? new Date(+F + (zona[1] === '-' ? -1 : 1) * (zona[2] * 60 + +zona[3]) * 6e4) : F; // la fecha en la zona de la boda
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const dd = local.getUTCDate(), mm = local.getUTCMonth(), aa = local.getUTCFullYear();
  I.fechaLarga = `${dias[local.getUTCDay()]} ${dd} de ${meses[mm]} de ${aa}`;
  const datos = [[dd, 'día'], [meses[mm].slice(0, 3), 'mes'], [String(aa).slice(2), 'año']];
  const caja = I.$('#raspas'), listas = new Set();
  caja.innerHTML = datos.map(([v, n]) => `<div class="raspa"><span class="moneda"><b>${v}</b><canvas aria-hidden="true"></canvas></span><small>${n}</small></div>`).join('');
  const celebrar = () => {
    const r = caja.getBoundingClientRect(), y = r.top + r.height / 2;
    I.fx.confeti(S0() * .25, y, 60); I.fx.confeti(S0() * .75, y, 60);
    const t = I.$('#fechaLarga'); t.textContent = I.fechaLarga[0].toUpperCase() + I.fechaLarga.slice(1); t.classList.add('ver'); I.$('#ver').hidden = true;
  }, S0 = () => I.S.vw;
  const lista = i => { if (listas.has(i)) return; listas.add(i); caja.children[i].classList.add('lista'); try { navigator.vibrate?.(14); } catch { /* opcional */ } if (listas.size === 3) celebrar(); };
  I.$$('canvas', caja).forEach((c, i) => {
    let x, w, celdas = new Set(), ult = null;
    const pintar = () => {
      if (listas.has(i) || celdas.size) return; x = I.lienzo(c); w = c.clientWidth;
      const g = x.createLinearGradient(0, 0, w, w); ['#f7a8b8', '#ffe3e6', '#e97694', '#ffd0d6', '#d9557a'].forEach((k, n) => g.addColorStop(n / 4, k));
      x.fillStyle = g; x.fillRect(0, 0, w, w); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1;
      for (let r = 6; r < w * .75; r += 7) { x.beginPath(); x.arc(w / 2, w / 2, r, 0, 7); x.stroke(); }
      x.fillStyle = '#a50f38'; x.beginPath(); const h = w * .17; x.moveTo(w / 2, w / 2 + h); x.bezierCurveTo(w / 2 - h * 2, w / 2 - h * .4, w / 2 - h * .8, w / 2 - h * 1.5, w / 2, w / 2 - h * .5); x.bezierCurveTo(w / 2 + h * .8, w / 2 - h * 1.5, w / 2 + h * 2, w / 2 - h * .4, w / 2, w / 2 + h); x.fill();
      x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round'; x.lineWidth = w * .3;
    };
    I.medidas.push(pintar);
    const raspar = e => {
      const r = c.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      x.beginPath(); x.moveTo(...(ult || [px - .1, py])); x.lineTo(px, py); x.stroke();
      const pasos = ult ? Math.ceil(Math.hypot(px - ult[0], py - ult[1]) / 8) : 1;
      for (let k = 1; k <= pasos; k++) { const u = k / pasos, a = ult ? I.mez(ult[0], px, u) : px, b = ult ? I.mez(ult[1], py, u) : py; for (const [ox, oy] of [[0, 0], [.1, 0], [-.1, 0], [0, .1], [0, -.1]]) celdas.add((I.lim(a / w + ox, 0, .99) * 7 | 0) + ',' + (I.lim(b / w + oy, 0, .99) * 7 | 0)); }
      ult = [px, py]; if (Math.random() < .3) I.fx.petalos(e.clientX, e.clientY, 1);
      if (celdas.size > 21) lista(i);
    };
    c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch { /* opcional */ } ult = null; raspar(e); };
    c.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') raspar(e); };
    c.onpointerup = c.onpointercancel = () => ult = null;
  });
  I.$('#ver').onclick = () => [0, 1, 2].forEach(i => setTimeout(() => lista(i), i * 260));

  const cont = I.$('#cuenta'), nombres = ['días', 'horas', 'minutos', 'segundos'];
  cont.innerHTML = nombres.map(n => `<div><b></b><small>${n}</small></div>`).join('');
  const cifras = I.$$('b', cont);
  const contar = () => {
    const s = Math.max(0, (F - Date.now()) / 1000 | 0);
    if (!s) { cont.innerHTML = '<p>¡Llegó el gran día!</p>'; clearInterval(tic); return; }
    [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) => {
      const t = i ? String(v | 0).padStart(2, '0') : String(v | 0), b = cifras[i]; if (b.textContent === t) return; b.textContent = t;
      if (!I.quieto) b.animate([{ transform: 'translateY(-45%) rotateX(70deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,1.4,.4,1)' });
    });
  };
  const tic = setInterval(contar, 1000); contar();
  const iso = d => d.toISOString().replace(/[-:]|\.\d+/g, '');
  I.$$('.agendar').forEach(a => a.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Boda de ' + C.novios.join(' y ')) + `&dates=${iso(F)}/${iso(new Date(+F + C.duracionHoras * 36e5))}&location=` + encodeURIComponent(C.ceremonia.mapa));
}
