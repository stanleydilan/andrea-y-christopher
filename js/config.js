/* TODO LO EDITABLE ESTÁ AQUÍ: nombres, fecha, lugares, horarios y textos. */
window.CONFIG = {
  ejemplo: true, // con false desaparece el aviso de "datos de ejemplo"
  novios: ['Andrea', 'Christopher'],
  fecha: '2027-10-16T16:00:00-03:00', // hora de la ceremonia, con zona horaria
  duracionHoras: 9,
  // las palabras entre *asteriscos* salen en letra manuscrita
  mensaje: 'Hay un día que soñamos con ver llegar, y solo está completo con tu *risa*, tu *abrazo* y tus mejores pasos de *baile*. Por eso esta carta voló hasta ti.',
  ceremonia: { titulo: 'La ceremonia', lugar: 'Capilla San Gabriel', direccion: 'Camino del Molino 420', hora: '4:00 p. m.', mapa: 'Capilla San Gabriel, Camino del Molino 420' },
  recepcion: { titulo: 'La fiesta', lugar: 'Hacienda Los Almendros', direccion: 'Kilómetro 5, vía al lago', hora: '6:00 p. m.', mapa: 'Hacienda Los Almendros' },
  itinerario: [
    ['4:00 p. m.', 'Ceremonia', 'anillos'],
    ['6:00 p. m.', 'Brindis', 'copas'],
    ['7:30 p. m.', 'Cena', 'plato'],
    ['9:00 p. m.', 'Primer baile', 'baile'],
    ['10:00 p. m.', '¡A la pista!', 'disco'],
  ],
  vestimenta: { titulo: 'Vístete de gala', texto: 'Traje formal y vestido largo. El blanco se lo dejamos a la novia.' },
  regalo: { titulo: 'Ábrelo, es para ti', texto: 'Tu presencia es nuestro mejor regalo. Si quieres darnos un detalle más, tendremos lluvia de sobres en la recepción.' },
  confirmarAntes: '16 de septiembre',
  whatsapp: '', // número con indicativo y sin signos, p. ej. 56912345678. Vacío: el invitado elige el chat.
};
