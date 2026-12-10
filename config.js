/* ==========================================================================
   CONFIG DEL TALLER: es lo único que se cambia por cliente.
   Todo lo que dice EJEMPLO o [completar] se reemplaza con los datos reales
   antes de mostrarle la página al dueño. Ver LEEME.md.
   ========================================================================== */
window.TALLER = {
  // true muestra la franja «Demo con datos de ejemplo» y las marcas [completar].
  // Ponlo en false cuando ya cargaste los datos reales del taller.
  modoEjemplo: false,

  nombre: 'Imperio Cars',
  bajada: 'Concepción',
  ciudad: 'Concepción Centro',
  direccion: 'Juan Martínez de Rozas 889',
  whatsapp: '56926356473',
  instagram: 'https://www.instagram.com/imperiocars.ccp/',
  google: '',                     // URL de la ficha o de las reseñas en Google. Vacío oculta el enlace

  // Título grande del inicio. Usa \n para cortar la línea donde quieras.
  titulo: 'Polarizado certificado\npara la revisión técnica',
  subtitulo: 'Polarizado, detailing, pintura de llantas y desabolladura en Concepción Centro. Eliges el servicio, ves el precio y reservas por WhatsApp.',

  // Color de acento de la marca del taller (puntos, aguja, detalles). Uno oscuro o saturado se ve mejor sobre el gris claro.
  colores: { acento: '#a67c1f' },

  // Precios «desde» en CLP para un sedán. EJEMPLO: no son precios de ningún taller.
  // usaTamano: el tamaño del vehículo cambia el precio. usaPintura: el estado de la pintura cambia el precio.
  // destacado: aparece en el inicio y en el tacómetro. unidad: texto opcional después del precio.
  servicios: [
    { id: 'polarizado', nombre: 'Polarizado americano',      corto: 'Polarizado',    incluye: 'Láminas en laterales y luneta, certificadas para la revisión técnica (70% delanteras, 28% traseras)', para: 'Para el calor, la privacidad y pasar la revisión técnica.', precio: 60000,  usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'nano',       nombre: 'Polarizado nanocerámico',   corto: 'Nanocerámico',  incluye: 'Lámina nanocerámica 3M, también certificada para la revisión técnica', para: 'Para bloquear más calor y mantener la visibilidad.', precio: 110000, usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'detailing',  nombre: 'Detailing',                 corto: 'Detailing',     incluye: 'Limpieza y recuperación de la pintura y el interior', para: 'Para un auto con la pintura y el interior apagados.', precio: 70000,  usaTamano: true,  usaPintura: true,  destacado: true },
    { id: 'llantas',    nombre: 'Pintura de llantas y calipers', corto: 'Llantas',   incluye: 'Pintura de las cuatro llantas y calipers', para: 'Para llantas rayadas o para cambiar el color.', precio: 120000, usaTamano: false, usaPintura: false, destacado: false, unidad: 'el juego' },
    { id: 'pintura',    nombre: 'Desabolladura y pintura',   corto: 'Desabolladura', incluye: 'Reparación y pintura de la pieza', para: 'Para abolladuras, rayones y golpes leves.', precio: 70000,  usaTamano: false, usaPintura: false, destacado: true, unidad: 'por pieza' },
  ],

  // El tamaño multiplica los servicios con usaTamano. EJEMPLO.
  tamanos: [
    { id: 'city',      nombre: 'City car',  mult: 0.9 },
    { id: 'sedan',     nombre: 'Sedán',     mult: 1 },
    { id: 'suv',       nombre: 'SUV',       mult: 1.2 },
    { id: 'camioneta', nombre: 'Camioneta', mult: 1.35 },
  ],

  // El estado de la pintura multiplica los servicios con usaPintura. EJEMPLO.
  pinturas: [
    { id: 'cuidada',  nombre: 'Bien cuidada',       linea: 'Sin rayas a la vista',         msg: 'bien cuidada',       mult: 1 },
    { id: 'finas',    nombre: 'Con rayas finas',    linea: 'Se ven al sol, no se sienten', msg: 'con rayas finas',    mult: 1.1 },
    { id: 'marcadas', nombre: 'Con rayas marcadas', linea: 'Se sienten al pasar la uña',   msg: 'con rayas marcadas', mult: 1.25 },
  ],

  // Horario real del taller en hora de Chile. EJEMPLO. Día sin tramos = cerrado.
  // Cada tramo es ['HH:MM', 'HH:MM']. Se puede poner más de uno (ej. corte para almorzar).
  horario: {
    zona: 'America/Santiago',
    dias: {
      lun: [['09:00', '19:00']],
mar: [['09:00', '19:00']],
mie: [['09:00', '19:00']],
jue: [['09:00', '19:00']],
vie: [['09:00', '19:00']],
      sab: [['09:00', '15:00']],
      dom: [],
    },
    feriados: ['2026-12-25', '2027-01-01', '2027-04-02', '2027-04-03', '2027-05-01', '2027-05-21'],
  },

  // Cotizador: cuántos días se ofrecen y los bloques para elegir. EJEMPLO.
  agenda: {
    diasAMostrar: 6,
    bloques: [
      { id: 'manana', nombre: 'Mañana', rango: '9:00 a 13:00' },
      { id: 'tarde',  nombre: 'Tarde',  rango: '14:00 a 19:00' },
    ],
  },
  redondeo: 1000, // el total se redondea a miles

  // Fotos del Instagram del taller (rutas dentro de fotos/ o URLs). Lista vacía o rutas vacías muestran los espacios marcados.
  // Recomendado: 6 fotos de unos 960 px de ancho, JPG o WebP de menos de 200 KB cada una.
  // La galería las muestra en 4:5 (el formato de Instagram) sin estirarlas; al tocarlas se ven completas.
  // pos (opcional): qué parte de la foto queda a la vista si hay que recortarla, ej. pos: '50% 30%' (horizontal y vertical).
  fotos: [
    { src: 'fotos/raptor.jpg',  texto: 'Ford Ranger Raptor rojo' },
    { src: 'fotos/ranger.jpg',  texto: 'Ford Ranger Raptor negra', pos: '50% 60%' },
    { src: 'fotos/kia.jpg',     texto: 'Kia blanco con llantas negras' },
    { src: 'fotos/mazda.jpg',   texto: 'Mazda rojo con vidrios polarizados' },
    { src: 'fotos/audi-a6.jpg', texto: 'Audi A6 con luneta polarizada' },
  ],

  // Reseñas REALES de Google del taller, copiadas tal cual. Nunca inventarlas.
  // estrellas (opcional): las que puso esa persona en Google, de 1 a 5. Vacío no muestra estrellas.
  // Mientras estén vacías se muestran como espacios por completar.
  resenas: {
    nota: '5,0',
    total: '49',
    lista: [
      { autor: 'Edison Eduardo Olivares Palma', texto: 'El polarizado quedó muy bien instalado, parejo y sin burbujas, dándole al vehículo una apariencia mucho más elegante y deportivo. Además, se nota que utilizaron un buen material y que el trabajo fue realizado con cuidado y profesionalismo. 100% recomendable, excelente atención y muy buen resultado. ¡Quedó impecable! 👌', cuando: 'hace 2 meses', estrellas: '' },
      { autor: 'jean alexis nova reyes', texto: '100% recomendados! Dejé mi auto para polarizado y el trabajo quedó de primer nivel: acabados muy limpios, sin detalles y con materiales de excelente calidad. Además, la atención al cliente fue muy amable 🤝🙌 Sin duda volvería a contratar sus servicios.', cuando: 'hace 2 meses', estrellas: '' },
      { autor: 'Gabriel Agoni', texto: 'Excelente experiencia. Llevé mi Tesla y la atención fue impecable. El trabajo quedó muy bien hecho, con muchísimo detalle y dedicación. Se nota la preocupación por cuidar el auto y entregar un resultado de calidad. 100% recomendado.', cuando: 'hace 2 meses', estrellas: '' },
    ],
  },
};
