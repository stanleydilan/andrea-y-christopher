/* Apertura: dos palomas traen el sobre; al tocar el sello se abre y sale la carta. */
{
  const puerta = I.$('#puerta'), sobre = I.$('#sobre'), sello = I.$('#sello'), carta = I.$('#carta'), solapa = I.$('#solapa');
  const C = window.CONFIG;
  // el enlace puede terminar en #familia-perez para saludar a cada invitado
  let quien = ''; try { quien = decodeURIComponent(location.hash.slice(1)).replace(/[-_+]+/g, ' ').trim().slice(0, 40); } catch { /* sin nombre */ }
  if (quien) I.$('#para').textContent = quien.replace(/(^|\s)\S/g, l => l.toUpperCase()).replace(/ (Y|De|Del|La) /g, l => l.toLowerCase());
  I.invitado = quien ? I.$('#para').textContent : '';
  const ini = C.novios.map(n => n[0]);
  const lacre = `<svg viewBox="0 0 100 100"><path d="M50 3C62 1 68 9 78 12C89 16 88 28 94 38C101 50 92 58 91 69C89 82 77 83 69 91C58 100 47 94 36 95C23 95 19 84 10 76C1 67 7 56 4 45C2 32 12 27 17 17C24 6 38 7 50 3Z" fill="#b30f38"/><path d="M50 3C62 1 68 9 78 12C89 16 88 28 94 38C80 20 60 10 34 9C40 7 45 5 50 3Z" fill="#e8476c"/><circle cx="50" cy="50" r="33" fill="#c41a45"/><path d="M50 17a33 33 0 0 1 33 33" fill="none" stroke="#7d0624" stroke-width="3"/><path d="M50 83a33 33 0 0 1-33-33" fill="none" stroke="#ef6b8a" stroke-width="2.5"/><text x="50" y="60" text-anchor="middle" font-family="Gwendolyn,cursive" font-weight="700" font-size="32" fill="#ffd3dc">${ini[0]}&amp;${ini[1]}</text></svg>`;
  sello.innerHTML = `<i class="m1">${lacre}</i><i class="m2">${lacre}</i>`;
  I.$('#forro').innerHTML = `<g transform="translate(-6 -6)">${I.ramo(16, 3)}</g><g transform="translate(346 -6) scale(-1 1)">${I.ramo(16, 8)}</g>`;
  I.$$('.esquina').forEach((e, i) => e.innerHTML = I.ramo(15, 5 + i * 6));

  let llegada = I.quieto ? 1 : 0, fuera = 0, viva = true;
  I.ticks.push((S, dt) => {
    if (!viva) return;
    llegada = Math.min(1, llegada + dt / 2.1);
    const e = 1 - (1 - llegada) ** 3, y = (1 - e) * -S.vh * .85 + Math.sin(S.t * 1.5) * 7, g = Math.sin(S.t * 1.1) * 1.4 + (1 - e) * 9;
    if (!fuera) sobre.style.transform = `translate3d(${(1 - e) * -S.vw * .3}px,${y}px,0) rotate(${g}deg)`;
  });
  const cinta = (x, a, b, c, d) => { x.strokeStyle = '#cf1745'; x.lineWidth = 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2 - (a - c) * .3, (b + d) / 2 + 12, c, d); x.stroke(); };
  I.fx.dibujos.push((x, S, dt) => {
    if (!viva) return;
    if (fuera) fuera += dt;
    const r = I.ancla.getBoundingClientRect(), cx = r.left + r.width / 2, top = r.top, w = sobre.offsetWidth;
    [-1, 1].forEach((l, i) => {
      const v = fuera * fuera * 260, px = cx + l * (w * .36 + 12 * Math.sin(S.t * 1.3 + i * 2)) + l * v * .8, py = top - w * .27 + Math.sin(S.t * 1.7 + i) * 8 - v;
      if (!fuera) cinta(x, px + l * 6, py + 16, cx + l * w * .40, top + 5);
      I.paloma(x, px, py, w * .46, S.t * 2.1 + i * .37, l, -.12);
    });
  });
  I.ancla = I.$('#ancla');

  const an = (el, k, o) => { const a = el.animate(k, { fill: 'forwards', easing: 'cubic-bezier(.3,.7,.2,1)', ...o, duration: I.quieto ? 1 : o.duration, delay: I.quieto ? 0 : o.delay || 0 }); return a.finished; };
  const abrir = async () => {
    if (I.abierto || sello.disabled) return; sello.disabled = true;
    I.musica.empezar(); try { navigator.vibrate?.([18, 40, 30]); } catch { /* opcional */ }
    const c = sello.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
    I.fx.petalos(cx, cy, 10); puerta.classList.add('abriendo');
    an(I.$('.m1'), [{ transform: 'none' }, { transform: 'translate(-34px,10px) rotate(-38deg)', offset: .4 }, { transform: 'translate(-70px,300px) rotate(-150deg)', opacity: 0 }], { duration: 1000, easing: 'ease-in' });
    an(I.$('.m2'), [{ transform: 'none' }, { transform: 'translate(34px,6px) rotate(32deg)', offset: .4 }, { transform: 'translate(80px,300px) rotate(140deg)', opacity: 0 }], { duration: 1050, easing: 'ease-in' });
    await I.espera(I.quieto ? 0 : 420);
    setTimeout(() => solapa.style.zIndex = 0, I.quieto ? 0 : 420);
    await an(solapa, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(180deg)' }], { duration: 850, easing: 'ease-in-out' });
    const r = sobre.getBoundingClientRect(); fuera = .01;
    I.fx.bandada(20, r.left + r.width / 2, r.top + 30, { crece: 1.5, pausa: .06 }); I.fx.petalos(r.left + r.width / 2, r.top + 20, 34);
    await an(carta, [{ transform: 'translateY(0)' }, { transform: 'translateY(-72%)' }], { duration: 950 });
    I.$$('.cuerpo').forEach(e => an(e, [{ transform: 'none' }, { transform: 'translateY(110vh)' }], { duration: 1100, easing: 'ease-in' }));
    an(solapa, [{ transform: 'rotateX(180deg)' }, { transform: 'translateY(110vh) rotateX(180deg)' }], { duration: 1100, easing: 'ease-in' });
    const k = Math.max(I.S.vw, I.S.vh) / carta.offsetWidth * 1.7;
    await an(carta, [{ transform: 'translateY(-72%)' }, { transform: 'translateY(-25%) scale(1.12)', offset: .4 }, { transform: `translateY(0) scale(${k})` }], { duration: 1300, easing: 'ease-in' });
    document.body.classList.remove('cerrada'); document.body.classList.add('abierta'); I.abierto = true; scrollTo(0, 0);
    await an(puerta, [{ opacity: 1 }, { opacity: 0 }], { duration: 750 });
    viva = false; puerta.remove(); I.$('#nombres').focus({ preventScroll: true });
  };
  sello.onclick = abrir; I.$('#sobre').addEventListener('click', abrir);
}
