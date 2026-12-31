/* Confirmación: el nombre se escribe en un farolito, se suelta al cielo y se envía por WhatsApp. */
{
  const C = window.CONFIG, f = I.$('#form'), nom = I.$('#nombre'), farol = I.$('#mifarol'), txt = I.$('#mifarol text'), num = I.$('#cuantos'), fin = I.$('#listo');
  let n = 1, va = true;
  I.$('#limite').textContent = C.confirmarAntes;
  if (I.invitado) nom.value = I.invitado;
  const pinta = () => { const t = nom.value.trim() || 'Tu nombre'; txt.textContent = t.length > 14 ? t.slice(0, 13) + '…' : t; txt.setAttribute('font-size', t.length > 9 ? 13 : 17); farol.classList.toggle('viva', !!nom.value.trim()); };
  nom.addEventListener('input', () => { pinta(); nom.setCustomValidity(''); }); pinta();
  const asiste = v => { va = v; I.$('#si').setAttribute('aria-pressed', v); I.$('#no').setAttribute('aria-pressed', !v); I.$('#cupos').hidden = !v; };
  I.$('#si').onclick = () => { asiste(true); I.fx.confeti(I.S.vw / 2, I.S.vh * .6, 30); }; I.$('#no').onclick = () => asiste(false);
  const cambia = d => { n = I.lim(n + d, 1, 10); num.textContent = n; };
  I.$('#menos').onclick = () => cambia(-1); I.$('#mas').onclick = () => cambia(1);
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const t = nom.value.trim(); if (!t) { nom.setCustomValidity('Escribe tu nombre para encender el farolito'); nom.reportValidity(); return; }
    const nota = I.$('#nota').value.trim();
    const msj = (va ? `¡Hola! Soy ${t} y confirmo que asistiré a la boda de ${C.novios.join(' y ')}. Seremos ${n} ${n === 1 ? 'persona' : 'personas'}.` : `¡Hola! Soy ${t}. Con mucho cariño les cuento que no podré acompañarlos en la boda de ${C.novios.join(' y ')}.`) + (nota ? `\n\n${nota}` : '');
    I.$('#enviar').href = `https://wa.me/${C.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msj)}`;
    document.activeElement?.blur(); farol.classList.add('viva'); f.inert = true;
    await I.espera(I.quieto ? 0 : 320); // deja que el teclado se cierre
    await I.centrar(farol); await I.espera(I.quieto ? 0 : 450); // se ve encendido un momento antes de volar
    const r = farol.getBoundingClientRect(); I.fx.petalos(r.left + r.width / 2, r.top + r.height, 16);
    await farol.animate([{ transform: 'none' }, { transform: 'translateY(12px) scale(1.08)', offset: .14 }, { transform: 'translate(-18px,-60px) rotate(-3deg)', offset: .4 }, { transform: `translate(${I.S.vw * .12}px,-${r.bottom + 80}px) scale(.55) rotate(5deg)` }], { duration: I.quieto ? 1 : 4200, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }).finished;
    I.fx.farol({ x: I.S.vw * .7, y: 90, t: 34, nombre: t.split(' ')[0] });
    f.hidden = true; fin.hidden = false; I.$('h3', fin).focus({ preventScroll: true });
    I.centrar(fin, 900);
  });
  I.$('#corregir').onclick = () => { fin.hidden = true; f.hidden = false; f.inert = false; farol.getAnimations().forEach(a => a.cancel()); };
}
