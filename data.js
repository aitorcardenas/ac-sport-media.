/* ==========================================================================
   AC SPORT MEDIA — Archivo central de datos (edita solo este archivo)
   ==========================================================================
   Aquí puedes actualizar:
   1. Enlaces de redes sociales y configuración del formulario (Formspree / Google Forms).
   2. Galerías y fotos (locales en /assets/... o carpetas públicas de Google Drive).
   3. Próximas coberturas del calendario.
   4. Preguntas frecuentes (FAQ).
   ========================================================================== */

window.AC_DATA = {
  /* ------------------------------------------------------------------------
     1. CONFIGURACIÓN GENERAL, REDES Y FORMULARIO
     ------------------------------------------------------------------------ */
  config: {
    instagramUrl: "https://www.instagram.com/ac_sportmedia/",
    instagramHandle: "@ac_sportmedia",
    contactEmail: "aitorsportmedia@gmail.com",

    // Opcional: si prefieres usar Formspree, pega aquí tu endpoint (ej: "https://formspree.io/f/tuCodigo").
    // Si lo dejas vacío, las solicitudes se enviarán directamente a contactEmail mediante FormSubmit.
    formspreeEndpoint: "",

    // Opcional: si prefieres usar Google Forms, pega aquí el enlace y aparecerá el botón.
    googleFormsUrl: "",

    // API Key gratuita de Google Drive para mostrar y descargar fotos directamente en la web.
    // Cómo obtenerla gratis: Google Cloud Console -> Habilitar "Google Drive API" -> Credenciales -> Crear clave de API.
    googleDriveApiKey: "AIzaSyD16EyD25eoe6K9JEXfnnKCHGHMmuKqRO4"
  },

  // Lista de redes y canales de contacto (añade o quita bloques libremente)
  redes: [
    {
      nombre: "Instagram",
      usuario: "@ac_sportmedia",
      url: "https://www.instagram.com/ac_sportmedia/",
      tipo: "instagram",
      destacada: true
    },
    {
      nombre: "Correo electrónico",
      usuario: "aitorsportmedia@gmail.com",
      url: "mailto:aitorsportmedia@gmail.com",
      tipo: "email",
      destacada: false
    }
    // Ejemplo para añadir otra red en el futuro:
    // {
    //   nombre: "TikTok",
    //   usuario: "@AC_SportMedia",
    //   url: "https://tiktok.com/@AC_SportMedia",
    //   tipo: "link",
    //   destacada: false
    // }
  ],

  /* ------------------------------------------------------------------------
     2. GALERÍAS Y ÁLBUMES
     ------------------------------------------------------------------------
     Campos de cada elemento:
     - id: identificador único
     - titulo: título corto de la foto o álbum
     - modalidad: "velocidad" | "triple-salto" | "lanzamiento-peso"
     - competicion: nombre de la competición (se usa en la vista "Por Competición")
     - fecha: fecha legible (ej. "15 Nov 2026")
     - imagen: ruta local (ej. "assets/velocidad.jpg") o URL directa
     - descripcion: texto breve visible en tarjeta y visor Lightbox
     - driveUrl: (opcional) enlace a carpeta pública de Google Drive para descargar el álbum completo

     NOTA: Dejamos "lanzamiento-peso" SIN elementos a propósito para que puedas ver
     la tarjeta automática de "PRÓXIMAMENTE" al pulsar ese filtro.
     Cuando tengas fotos de peso, solo añade un objeto con modalidad: "lanzamiento-peso".
     ------------------------------------------------------------------------ */
  galerias: [
    {
      id: "and-sub23-st",
      titulo: "Campeonato de Andalucía Individual Sub-23 Short Track",
      modalidad: "campeonato",
      competicion: "Campeonato de Andalucía Individual Sub-23 Short Track",
      fecha: "Short Track",
      imagen: "assets/andalucia-sub23-short-track.jpg",
      descripcion: "Galería completa del Campeonato de Andalucía Individual Sub-23 en pista cubierta. Accede al álbum de Google Drive para descargar tus fotos.",
      driveUrl: "https://drive.google.com/drive/folders/19n4ISOL3pb7grjyJ2vBOLmeRZmo5huvg?usp=sharing"
    },
    {
      id: "esp-sub18-cas",
      titulo: "Campeonato Español Atletismo Sub18 Castellón",
      modalidad: "campeonato",
      competicion: "Campeonato Español Atletismo Sub18 Castellón",
      fecha: "Castellón",
      imagen: "assets/espana-sub18-castellon.jpg",
      descripcion: "Cobertura del Campeonato de España Sub-18 en Castellón. Accede al álbum completo en Flickr.",
      driveUrl: "https://flic.kr/s/aHBqjCYpmD"
    },
    {
      id: "and-sub18-st",
      titulo: "Campeonato de Andalucía Individual Sub-18 Short Track",
      modalidad: "campeonato",
      competicion: "Campeonato de Andalucía Individual Sub-18 Short Track",
      fecha: "Short Track",
      imagen: "assets/andalucia-sub18-short-track.jpg",
      descripcion: "Galería completa del Campeonato de Andalucía Individual Sub-18 en pista cubierta. Accede al álbum de Google Drive para descargar tus fotos.",
      driveUrl: "https://drive.google.com/drive/folders/1M0326cEjDdSTAWup_QDL33p8t1Jur6CC?usp=sharing"
    }
  ],

  /* ------------------------------------------------------------------------
     3. PRÓXIMAS COBERTURAS (CALENDARIO)
     ------------------------------------------------------------------------ */
  coberturas: [
    // Ejemplo para añadir una cobertura cuando la tengas confirmada:
    // {
    //   fecha: "13 Dic 2026",
    //   competicion: "Control Provincial de Pista Cubierta",
    //   lugar: "Pista Cubierta de Antequera",
    //   pruebas: ["Velocidad", "Triple Salto", "Lanzamiento de Peso"],
    //   estado: "Próximamente"
    // }
  ],

  /* ------------------------------------------------------------------------
     4. PREGUNTAS FRECUENTES (FAQ)
     ------------------------------------------------------------------------ */
  faqs: [
    {
      pregunta: "¿Cómo descargo mis fotos en máxima calidad?",
      respuesta: "Cada competición publicada incluye un botón directo a su carpeta de Google Drive. Solo tienes que abrir el álbum, buscar tu serie o prueba y pulsar el icono de descarga para guardar la imagen en máxima resolución sin pérdida."
    },
    {
      pregunta: "¿Son gratuitas o tienen coste?",
      respuesta: "Las galerías públicas con nuestra marca de agua son totalmente gratuitas para que atletas y clubes puedan compartirlas en redes. Si necesitas el archivo original sin marca de agua para impresión o cobertura personalizada de tu club, escríbenos desde el formulario."
    },
    {
      pregunta: "¿Cómo debo mencionar a @AC_SportMedia en Instagram?",
      respuesta: "Al subir tu foto a publicaciones o historias, etiqueta a @AC_SportMedia en la imagen o menciónanos en el texto. Recuerda mantener visible la marca de agua sin recortarla: es la mejor forma de apoyar que sigamos cubriendo competiciones."
    },
    {
      pregunta: "¿Cuánto tardan en subirse tras la competición?",
      respuesta: "Normalmente publicamos un primer avance en Instagram en menos de 24 horas y la galería completa editada en un plazo de 2 a 4 días tras la jornada, según el volumen de pruebas cubiertas."
    }
  ]
};
