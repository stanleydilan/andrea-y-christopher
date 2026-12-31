/* Andrea y Christopher en caricatura. Las cabezas se comparten entre todas las escenas.
   mira: hacia dónde giran la cara (-1 izquierda, 0 de frente, 1 derecha). */
{
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="peloA" x2="0" y2="1"><stop stop-color="#3f241c"/><stop offset=".5" stop-color="#5a3224"/><stop offset="1" stop-color="#b0623a"/></linearGradient></defs></svg>`);
  const ojo = (x, c, r = 4.6) => `<g class="ojo"><ellipse cx="${x}" cy="-3" rx="${r}" ry="${r * 1.22}" fill="${c}"/><circle cx="${x + 1.5}" cy="-5" r="1.6" fill="#fff"/></g>`;

  I.cabezaC = (mira = 0) => { const d = mira * 5; return `
    <circle cx="${-36 - d * .3}" cy="1" r="7.5" fill="#cf9270"/><circle cx="${36 - d * .3}" cy="1" r="7.5" fill="#cf9270"/>
    <path d="M-36-16C-39 8-35 26-25 36C-16 45 16 45 25 36C35 26 39 8 36-16C33-44-33-44-36-16Z" fill="#e2a984"/>
    <path d="M-37.5 4C-38 20-34 29-25.5 37C-16 46 16 46 25.5 37C34 29 38 20 37.5 4C34 18 30 25 22 30C${13 + d} 33 ${10 + d} 30.5 ${d} 30.5C${-10 + d} 30.5 ${-13 + d} 33-22 30C-30 25-34 18-37.5 4Z" fill="#4a3027" opacity=".62"/>
    <path d="M${-11 + d} 36Q${d} 32.5 ${11 + d} 36Q${8 + d} 42.5 ${d} 42.5Q${-8 + d} 42.5 ${-11 + d} 36Z" fill="#3a251e" opacity=".45"/>
    <path d="M-37-6C-41-26-38-38-31-44L31-44C39-38 41-26 37-6C35-14 34-20 32-26L-32-26C-34-20-35-14-37-6Z" fill="#33262a"/>
    <path d="M-35-24C-43-39-38-53-27-56C-23-66-9-70-1-65C8-71 21-67 25-59C37-55 42-41 35-25C33-30 30-33 26-34C20-30 13-33 9-35C5-29-3-27-8-31C-9-23-18-17-25-20C-22-23-21-26-22-29C-26-24-31-22-35-24Z" fill="#1f181b"/>
    <path d="M-28-45C-25-55-15-59-8-55M-14-39C-13-50-2-57 7-53M3-42C5-53 16-58 23-51M17-39C21-46 28-47 32-42M-25-31C-22-37-18-40-14-41" fill="none" stroke="#51434a" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(${d} 0)"><circle cx="-23" cy="12" r="7" fill="#ee7f6c" opacity=".38"/><circle cx="23" cy="12" r="7" fill="#ee7f6c" opacity=".38"/>
      <path d="M-25-15.5C-21-21-12-21.5-7-17.5M7-17.5C12-21.5 21-21 25-15.5" fill="none" stroke="#261b1b" stroke-width="3.7" stroke-linecap="round"/>${ojo(-15, '#2f1c16', 4.1)}${ojo(15, '#2f1c16', 4.1)}
      <path d="M-6 11Q-4 14.5 0 14Q4 14.5 6 11" fill="none" stroke="#b87553" stroke-width="2.4" stroke-linecap="round"/><path d="M5.5 10.5A2.3 2.3 0 0 0 5 14.5" fill="none" stroke="#e9edf2" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M-13 19.5Q-6 16.5 0 17.5Q6 16.5 13 19Q6 21 0 22Q-6 21.5-13 19.5Z" fill="#4a3027" opacity=".3"/>
      <path d="M-13 21.5Q0 31.5 14 20.5" fill="none" stroke="#a8434a" stroke-width="3" stroke-linecap="round"/><path d="M-6 29.5Q0 32.5 6 29.3" fill="none" stroke="#d98a7c" stroke-width="1.8" stroke-linecap="round"/><path d="M15.5 17.5Q18 20 16.5 23M-14.5 18.5Q-16.5 21-15 23.5" fill="none" stroke="#b87553" stroke-width="1.6" stroke-linecap="round"/>
      <g fill="#fff" fill-opacity=".14" stroke="#17141b" stroke-width="2.6" stroke-linejoin="round"><path d="M-29.5-10.5Q-29.5-12-28-12L-5-10.5Q-3.5-10.5-3.7-9L-5 4Q-5.5 7-8.5 7H-23Q-26.5 7-27.5 3.5Z"/><path d="M29.5-10.5Q29.5-12 28-12L5-10.5Q3.5-10.5 3.7-9L5 4Q5.5 7 8.5 7H23Q26.5 7 27.5 3.5Z"/></g><path d="M-3.7-7Q0-9 3.7-7M-29-9L${-36 - d}-7M29-9L${36 - d}-7" fill="none" stroke="#17141b" stroke-width="2.8"/></g>`; };

  // melena larga: va detrás del cuerpo
  I.melena = '<path d="M-32-20C-44 10-32 24-42 46C-50 64-40 80-30 92C-12 84 14 84 30 92C42 80 50 62 42 46C34 26 44 8 32-20Z" fill="url(#peloA)"/>';
  I.nucaA = '<path d="M-34-6C-38-48 38-48 34-6C46 22 44 60 33 94C22 86 12 98 0 92C-12 98-22 86-33 94C-44 60-46 22-34-6Z" fill="url(#peloA)"/><path d="M-3-38C-12 0-14 50-8 84M12-34C22 4 22 50 14 82M-22-26C-32 10-32 50-25 80" fill="none" stroke="#8a4f33" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
  /* suelto: pelo largo (la pedida); si no, moño con flores y mechones (novia) */
  I.cabezaA = (mira = 0, suelto = false) => { const d = mira * 6; return `
    ${suelto ? ''
      : '<g><circle cx="4" cy="-55" r="17" fill="#4b2a20"/><path d="M-8-58C-4-70 14-70 18-58M-6-50C2-60 14-58 17-48M0-44C4-52 12-52 14-44" fill="none" stroke="#8a4a30" stroke-width="3" stroke-linecap="round"/></g>'}
    <circle cx="-31" cy="4" r="6" fill="#e3a684"/><circle cx="31" cy="4" r="6" fill="#e3a684"/><path d="M-32 11V19M32 11V19" stroke="#f3d08a" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-31-14C-34 14-24 37 0 41C24 37 34 14 31-14C29-40-29-40-31-14Z" fill="#f3c3a4"/>
    <g transform="translate(${d} 0)"><circle cx="-20" cy="10" r="6.5" fill="#f08a86" opacity=".5"/><circle cx="20" cy="10" r="6.5" fill="#f08a86" opacity=".5"/>
      <path d="M-22-15Q-14-20-6-16M6-16Q14-20 22-15" fill="none" stroke="#54301f" stroke-width="2.6" stroke-linecap="round"/>${ojo(-13.5, '#5a3a1c', 5)}${ojo(13.5, '#5a3a1c', 5)}
      <path d="M-20-6Q-14-12-7.5-7M20-6Q14-12 7.5-7M-20-6L-23.5-8.5M20-6L23.5-8.5" fill="none" stroke="#2d1712" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-2.5 8Q0 10.5 2.5 8" fill="none" stroke="#d08f70" stroke-width="2.2" stroke-linecap="round"/><path d="M-9 19Q0 21 9 19Q6 28.5 0 28.5Q-6 28.5-9 19Z" fill="#c23a50"/><path d="M-7.5 19.7Q0 21.5 7.5 19.7L6.5 22.3Q0 24-6.5 22.3Z" fill="#fff"/></g>
    <path d="M${-2 + d * .5}-41C-22-42-37-28-35-6C-34 8-41 20-38 34C-36 44-29 44-28 38C-34 30-28 14-27 2C-25-14-16-28 ${-2 + d * .5}-34Z" fill="url(#peloA)"/>
    <path d="M${-2 + d * .5}-41C20-44 37-28 35-6C34 8 41 20 38 34C36 44 29 44 28 38C34 30 28 14 27 2C25-14 14-28 ${-2 + d * .5}-34Z" fill="url(#peloA)"/>
    <path d="M-29-18C-24-32-12-38-4-39M29-18C24-32 12-38 2-39" fill="none" stroke="#7d4830" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    ${suelto ? '' : [[-27, -33, 6], [-16, -42, 7], [-3, -46, 6], [11, -44, 7.5], [24, -36, 6]].map(([x, y, r], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cy="${-r * .62}" r="${r * .55}" transform="rotate(${a})" fill="${['#fff', '#ffc4cc', '#e8627f'][i % 3]}"/>`).join('')}<circle r="${r * .32}" fill="#ffd36b"/></g>`).join('')}`; };

  /* Retrato de cuerpo entero para el arco del inicio */
  I.$('#pareja').innerHTML = `<path d="M170 84C146 130 132 250 118 326H262C256 250 226 130 200 84Z" fill="#fff" opacity=".55"/>
    <g class="cuerpoC"><path d="M56 206H88L86 312H58ZM88 206H120L118 312H90Z" fill="#17161d"/><path d="M46 322Q48 308 62 308H86V322ZM90 322V308H112Q128 309 130 322Z" fill="#0d0c11"/>
      <path d="M70 84H106V112H70Z" fill="#cf9270"/><path d="M36 124C40 108 66 102 88 102C110 102 136 108 140 124L144 216Q88 232 32 216Z" fill="#24232c"/><path d="M64 103L88 176L112 103L100 96L88 108L76 96Z" fill="#fff"/><path d="M76 96L88 108L79 118L66 101ZM100 96L88 108L97 118L110 101Z" fill="#f1edf0"/>
      <path d="M83 108H93L96 118L94 164L88 173L82 164L80 118Z" fill="#7b7c88"/><path d="M83 108H93L95 116H81Z" fill="#5f606c"/><path d="M64 103L50 122L60 128L56 136L87 184L88 176ZM112 103L126 122L116 128L120 136L89 184L88 176Z" fill="#111017"/><path d="M88 184V222" stroke="#111017" stroke-width="2"/><circle cx="92" cy="196" r="2.4" fill="#5d5c69"/>
      <path d="M42 124C28 136 24 176 30 206" fill="none" stroke="#1c1b23" stroke-width="21" stroke-linecap="round"/><path d="M22 206H40" stroke="#fff" stroke-width="5"/><circle cx="31" cy="217" r="9" fill="#e2a984"/>
      <g transform="translate(120 142)"><circle r="6.5" fill="#e8627f"/><circle cx="6" cy="4" r="4.5" fill="#fff"/><path d="M-2 5L-6 14" stroke="#5f8364" stroke-width="3" stroke-linecap="round"/></g></g>
    <g class="cabC"><g transform="translate(88 58) scale(1.04)">${I.cabezaC(.5)}</g></g>
    <g class="cuerpoA2"><path d="M154 190C146 240 130 290 116 322Q186 338 258 322C246 288 226 240 218 190Z" fill="#fffdfb"/><path d="M168 200C162 250 152 292 142 326M204 200C210 250 222 292 232 326M186 204V330" fill="none" stroke="#f0d6da" stroke-width="3"/><path d="M116 322Q186 338 258 322L253 308Q186 322 121 308Z" fill="#fbe6e8"/>
      <path d="M172 108H200V134H172Z" fill="#e3a684"/><path d="M150 146C154 128 172 126 186 126C200 126 218 128 222 146L216 160H156Z" fill="#f3c3a4"/><path d="M152 150Q170 142 186 152Q202 142 220 150L218 196H154Z" fill="#fff6f4"/><path d="M153 186H219V196H153Z" fill="#e8b4bd"/><path d="M152 150Q170 142 186 152Q202 142 220 150" fill="none" stroke="#f0c9cf" stroke-width="3"/>
      <path d="M154 142C142 160 146 186 176 198M218 142C232 160 226 186 196 198" fill="none" stroke="#f3c3a4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(186 206)">${I.ramillete()}</g></g>
    <g class="cabA"><g transform="translate(186 92) scale(.98)">${I.cabezaA(-.5)}</g></g>`;

  // cabezas de la escena de los caminos
  I.$('#el .cab').innerHTML = `<g transform="translate(66 28) scale(.74)">${I.cabezaC(1)}</g>`;
  I.$('#ella .cab').innerHTML = `<g transform="translate(66 30) scale(.7)">${I.cabezaA(1)}</g>`;
}
