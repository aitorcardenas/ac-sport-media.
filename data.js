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
      id: "sub18-nerja",
      titulo: "Campeonato Sub-18 Nerja",
      modalidad: "campeonato",
      competicion: "Campeonato Sub-18 Nerja",
      fecha: "Nerja",
      imagen: "assets/Sub18 Nerja/DSC_0380.JPG",
      descripcion: "Galería completa del Campeonato Sub-18 en Nerja. Haz clic para ver y descargar tus fotos.",
      fotos: [\r\n        "assets/Sub18 Nerja/CSC_0025.JPG",\r\n        "assets/Sub18 Nerja/CSC_0030.JPG",\r\n        "assets/Sub18 Nerja/CSC_0031.JPG",\r\n        "assets/Sub18 Nerja/DSC_0002.JPG",\r\n        "assets/Sub18 Nerja/DSC_0003.JPG",\r\n        "assets/Sub18 Nerja/DSC_0004.JPG",\r\n        "assets/Sub18 Nerja/DSC_0005.JPG",\r\n        "assets/Sub18 Nerja/DSC_0006.JPG",\r\n        "assets/Sub18 Nerja/DSC_0007.JPG",\r\n        "assets/Sub18 Nerja/DSC_0008.JPG",\r\n        "assets/Sub18 Nerja/DSC_0009.JPG",\r\n        "assets/Sub18 Nerja/DSC_0010.JPG",\r\n        "assets/Sub18 Nerja/DSC_0011.JPG",\r\n        "assets/Sub18 Nerja/DSC_0012.JPG",\r\n        "assets/Sub18 Nerja/DSC_0013.JPG",\r\n        "assets/Sub18 Nerja/DSC_0014.JPG",\r\n        "assets/Sub18 Nerja/DSC_0015.JPG",\r\n        "assets/Sub18 Nerja/DSC_0016.JPG",\r\n        "assets/Sub18 Nerja/DSC_0017.JPG",\r\n        "assets/Sub18 Nerja/DSC_0018.JPG",\r\n        "assets/Sub18 Nerja/DSC_0019.JPG",\r\n        "assets/Sub18 Nerja/DSC_0020.JPG",\r\n        "assets/Sub18 Nerja/DSC_0021.JPG",\r\n        "assets/Sub18 Nerja/DSC_0022.JPG",\r\n        "assets/Sub18 Nerja/DSC_0023.JPG",\r\n        "assets/Sub18 Nerja/DSC_0024.JPG",\r\n        "assets/Sub18 Nerja/DSC_0028.JPG",\r\n        "assets/Sub18 Nerja/DSC_0032.JPG",\r\n        "assets/Sub18 Nerja/DSC_0033.JPG",\r\n        "assets/Sub18 Nerja/DSC_0034.JPG",\r\n        "assets/Sub18 Nerja/DSC_0035.JPG",\r\n        "assets/Sub18 Nerja/DSC_0036.JPG",\r\n        "assets/Sub18 Nerja/DSC_0037.JPG",\r\n        "assets/Sub18 Nerja/DSC_0038.JPG",\r\n        "assets/Sub18 Nerja/DSC_0039.JPG",\r\n        "assets/Sub18 Nerja/DSC_0040.JPG",\r\n        "assets/Sub18 Nerja/DSC_0041.JPG",\r\n        "assets/Sub18 Nerja/DSC_0042.JPG",\r\n        "assets/Sub18 Nerja/DSC_0043.JPG",\r\n        "assets/Sub18 Nerja/DSC_0044.JPG",\r\n        "assets/Sub18 Nerja/DSC_0045.JPG",\r\n        "assets/Sub18 Nerja/DSC_0046.JPG",\r\n        "assets/Sub18 Nerja/DSC_0047.JPG",\r\n        "assets/Sub18 Nerja/DSC_0048.JPG",\r\n        "assets/Sub18 Nerja/DSC_0049.JPG",\r\n        "assets/Sub18 Nerja/DSC_0050.JPG",\r\n        "assets/Sub18 Nerja/DSC_0051.JPG",\r\n        "assets/Sub18 Nerja/DSC_0052.JPG",\r\n        "assets/Sub18 Nerja/DSC_0053.JPG",\r\n        "assets/Sub18 Nerja/DSC_0054.JPG",\r\n        "assets/Sub18 Nerja/DSC_0055.JPG",\r\n        "assets/Sub18 Nerja/DSC_0056.JPG",\r\n        "assets/Sub18 Nerja/DSC_0057.JPG",\r\n        "assets/Sub18 Nerja/DSC_0058.JPG",\r\n        "assets/Sub18 Nerja/DSC_0059.JPG",\r\n        "assets/Sub18 Nerja/DSC_0060.JPG",\r\n        "assets/Sub18 Nerja/DSC_0061.JPG",\r\n        "assets/Sub18 Nerja/DSC_0062.JPG",\r\n        "assets/Sub18 Nerja/DSC_0063.JPG",\r\n        "assets/Sub18 Nerja/DSC_0064.JPG",\r\n        "assets/Sub18 Nerja/DSC_0066.JPG",\r\n        "assets/Sub18 Nerja/DSC_0067.JPG",\r\n        "assets/Sub18 Nerja/DSC_0068.JPG",\r\n        "assets/Sub18 Nerja/DSC_0069.JPG",\r\n        "assets/Sub18 Nerja/DSC_0070.JPG",\r\n        "assets/Sub18 Nerja/DSC_0071.JPG",\r\n        "assets/Sub18 Nerja/DSC_0072.JPG",\r\n        "assets/Sub18 Nerja/DSC_0073.JPG",\r\n        "assets/Sub18 Nerja/DSC_0074.JPG",\r\n        "assets/Sub18 Nerja/DSC_0075.JPG",\r\n        "assets/Sub18 Nerja/DSC_0076.JPG",\r\n        "assets/Sub18 Nerja/DSC_0077.JPG",\r\n        "assets/Sub18 Nerja/DSC_0078.JPG",\r\n        "assets/Sub18 Nerja/DSC_0079.JPG",\r\n        "assets/Sub18 Nerja/DSC_0080.JPG",\r\n        "assets/Sub18 Nerja/DSC_0081.JPG",\r\n        "assets/Sub18 Nerja/DSC_0082.JPG",\r\n        "assets/Sub18 Nerja/DSC_0083.JPG",\r\n        "assets/Sub18 Nerja/DSC_0084.JPG",\r\n        "assets/Sub18 Nerja/DSC_0085.JPG",\r\n        "assets/Sub18 Nerja/DSC_0086.JPG",\r\n        "assets/Sub18 Nerja/DSC_0087.JPG",\r\n        "assets/Sub18 Nerja/DSC_0088.JPG",\r\n        "assets/Sub18 Nerja/DSC_0089.JPG",\r\n        "assets/Sub18 Nerja/DSC_0090.JPG",\r\n        "assets/Sub18 Nerja/DSC_0091.JPG",\r\n        "assets/Sub18 Nerja/DSC_0092.JPG",\r\n        "assets/Sub18 Nerja/DSC_0093.JPG",\r\n        "assets/Sub18 Nerja/DSC_0094.JPG",\r\n        "assets/Sub18 Nerja/DSC_0095.JPG",\r\n        "assets/Sub18 Nerja/DSC_0096.JPG",\r\n        "assets/Sub18 Nerja/DSC_0097.JPG",\r\n        "assets/Sub18 Nerja/DSC_0098.JPG",\r\n        "assets/Sub18 Nerja/DSC_0099.JPG",\r\n        "assets/Sub18 Nerja/DSC_0100.JPG",\r\n        "assets/Sub18 Nerja/DSC_0101.JPG",\r\n        "assets/Sub18 Nerja/DSC_0102.JPG",\r\n        "assets/Sub18 Nerja/DSC_0103.JPG",\r\n        "assets/Sub18 Nerja/DSC_0104.JPG",\r\n        "assets/Sub18 Nerja/DSC_0105.JPG",\r\n        "assets/Sub18 Nerja/DSC_0106.JPG",\r\n        "assets/Sub18 Nerja/DSC_0107.JPG",\r\n        "assets/Sub18 Nerja/DSC_0108.JPG",\r\n        "assets/Sub18 Nerja/DSC_0109.JPG",\r\n        "assets/Sub18 Nerja/DSC_0110.JPG",\r\n        "assets/Sub18 Nerja/DSC_0111.JPG",\r\n        "assets/Sub18 Nerja/DSC_0112.JPG",\r\n        "assets/Sub18 Nerja/DSC_0113.JPG",\r\n        "assets/Sub18 Nerja/DSC_0114.JPG",\r\n        "assets/Sub18 Nerja/DSC_0115.JPG",\r\n        "assets/Sub18 Nerja/DSC_0116.JPG",\r\n        "assets/Sub18 Nerja/DSC_0117.JPG",\r\n        "assets/Sub18 Nerja/DSC_0118.JPG",\r\n        "assets/Sub18 Nerja/DSC_0119.JPG",\r\n        "assets/Sub18 Nerja/DSC_0120.JPG",\r\n        "assets/Sub18 Nerja/DSC_0121.JPG",\r\n        "assets/Sub18 Nerja/DSC_0122.JPG",\r\n        "assets/Sub18 Nerja/DSC_0123.JPG",\r\n        "assets/Sub18 Nerja/DSC_0124.JPG",\r\n        "assets/Sub18 Nerja/DSC_0125.JPG",\r\n        "assets/Sub18 Nerja/DSC_0126.JPG",\r\n        "assets/Sub18 Nerja/DSC_0127.JPG",\r\n        "assets/Sub18 Nerja/DSC_0128.JPG",\r\n        "assets/Sub18 Nerja/DSC_0129.JPG",\r\n        "assets/Sub18 Nerja/DSC_0130.JPG",\r\n        "assets/Sub18 Nerja/DSC_0131.JPG",\r\n        "assets/Sub18 Nerja/DSC_0132.JPG",\r\n        "assets/Sub18 Nerja/DSC_0133.JPG",\r\n        "assets/Sub18 Nerja/DSC_0134.JPG",\r\n        "assets/Sub18 Nerja/DSC_0135.JPG",\r\n        "assets/Sub18 Nerja/DSC_0136.JPG",\r\n        "assets/Sub18 Nerja/DSC_0137.JPG",\r\n        "assets/Sub18 Nerja/DSC_0138.JPG",\r\n        "assets/Sub18 Nerja/DSC_0139.JPG",\r\n        "assets/Sub18 Nerja/DSC_0140.JPG",\r\n        "assets/Sub18 Nerja/DSC_0141.JPG",\r\n        "assets/Sub18 Nerja/DSC_0142.JPG",\r\n        "assets/Sub18 Nerja/DSC_0143.JPG",\r\n        "assets/Sub18 Nerja/DSC_0144.JPG",\r\n        "assets/Sub18 Nerja/DSC_0145.JPG",\r\n        "assets/Sub18 Nerja/DSC_0146.JPG",\r\n        "assets/Sub18 Nerja/DSC_0147.JPG",\r\n        "assets/Sub18 Nerja/DSC_0148.JPG",\r\n        "assets/Sub18 Nerja/DSC_0149.JPG",\r\n        "assets/Sub18 Nerja/DSC_0150.JPG",\r\n        "assets/Sub18 Nerja/DSC_0151.JPG",\r\n        "assets/Sub18 Nerja/DSC_0152.JPG",\r\n        "assets/Sub18 Nerja/DSC_0153.JPG",\r\n        "assets/Sub18 Nerja/DSC_0154.JPG",\r\n        "assets/Sub18 Nerja/DSC_0155.JPG",\r\n        "assets/Sub18 Nerja/DSC_0156.JPG",\r\n        "assets/Sub18 Nerja/DSC_0157.JPG",\r\n        "assets/Sub18 Nerja/DSC_0158.JPG",\r\n        "assets/Sub18 Nerja/DSC_0159.JPG",\r\n        "assets/Sub18 Nerja/DSC_0160.JPG",\r\n        "assets/Sub18 Nerja/DSC_0161.JPG",\r\n        "assets/Sub18 Nerja/DSC_0162.JPG",\r\n        "assets/Sub18 Nerja/DSC_0163.JPG",\r\n        "assets/Sub18 Nerja/DSC_0164.JPG",\r\n        "assets/Sub18 Nerja/DSC_0165.JPG",\r\n        "assets/Sub18 Nerja/DSC_0166.JPG",\r\n        "assets/Sub18 Nerja/DSC_0167.JPG",\r\n        "assets/Sub18 Nerja/DSC_0168.JPG",\r\n        "assets/Sub18 Nerja/DSC_0169.JPG",\r\n        "assets/Sub18 Nerja/DSC_0170.JPG",\r\n        "assets/Sub18 Nerja/DSC_0171.JPG",\r\n        "assets/Sub18 Nerja/DSC_0172.JPG",\r\n        "assets/Sub18 Nerja/DSC_0173.JPG",\r\n        "assets/Sub18 Nerja/DSC_0174.JPG",\r\n        "assets/Sub18 Nerja/DSC_0175.JPG",\r\n        "assets/Sub18 Nerja/DSC_0176.JPG",\r\n        "assets/Sub18 Nerja/DSC_0177.JPG",\r\n        "assets/Sub18 Nerja/DSC_0178.JPG",\r\n        "assets/Sub18 Nerja/DSC_0179.JPG",\r\n        "assets/Sub18 Nerja/DSC_0180.JPG",\r\n        "assets/Sub18 Nerja/DSC_0181.JPG",\r\n        "assets/Sub18 Nerja/DSC_0182.JPG",\r\n        "assets/Sub18 Nerja/DSC_0183.JPG",\r\n        "assets/Sub18 Nerja/DSC_0184.JPG",\r\n        "assets/Sub18 Nerja/DSC_0185.JPG",\r\n        "assets/Sub18 Nerja/DSC_0186.JPG",\r\n        "assets/Sub18 Nerja/DSC_0187.JPG",\r\n        "assets/Sub18 Nerja/DSC_0188.JPG",\r\n        "assets/Sub18 Nerja/DSC_0189.JPG",\r\n        "assets/Sub18 Nerja/DSC_0190.JPG",\r\n        "assets/Sub18 Nerja/DSC_0191.JPG",\r\n        "assets/Sub18 Nerja/DSC_0192.JPG",\r\n        "assets/Sub18 Nerja/DSC_0193.JPG",\r\n        "assets/Sub18 Nerja/DSC_0194.JPG",\r\n        "assets/Sub18 Nerja/DSC_0195.JPG",\r\n        "assets/Sub18 Nerja/DSC_0196.JPG",\r\n        "assets/Sub18 Nerja/DSC_0197.JPG",\r\n        "assets/Sub18 Nerja/DSC_0198.JPG",\r\n        "assets/Sub18 Nerja/DSC_0199.JPG",\r\n        "assets/Sub18 Nerja/DSC_0200.JPG",\r\n        "assets/Sub18 Nerja/DSC_0201.JPG",\r\n        "assets/Sub18 Nerja/DSC_0202.JPG",\r\n        "assets/Sub18 Nerja/DSC_0203.JPG",\r\n        "assets/Sub18 Nerja/DSC_0204.JPG",\r\n        "assets/Sub18 Nerja/DSC_0205.JPG",\r\n        "assets/Sub18 Nerja/DSC_0206.JPG",\r\n        "assets/Sub18 Nerja/DSC_0207.JPG",\r\n        "assets/Sub18 Nerja/DSC_0208.JPG",\r\n        "assets/Sub18 Nerja/DSC_0209.JPG",\r\n        "assets/Sub18 Nerja/DSC_0210.JPG",\r\n        "assets/Sub18 Nerja/DSC_0211.JPG",\r\n        "assets/Sub18 Nerja/DSC_0212.JPG",\r\n        "assets/Sub18 Nerja/DSC_0213.JPG",\r\n        "assets/Sub18 Nerja/DSC_0214.JPG",\r\n        "assets/Sub18 Nerja/DSC_0215.JPG",\r\n        "assets/Sub18 Nerja/DSC_0216.JPG",\r\n        "assets/Sub18 Nerja/DSC_0217.JPG",\r\n        "assets/Sub18 Nerja/DSC_0218.JPG",\r\n        "assets/Sub18 Nerja/DSC_0219.JPG",\r\n        "assets/Sub18 Nerja/DSC_0220.JPG",\r\n        "assets/Sub18 Nerja/DSC_0221.JPG",\r\n        "assets/Sub18 Nerja/DSC_0222.JPG",\r\n        "assets/Sub18 Nerja/DSC_0223.JPG",\r\n        "assets/Sub18 Nerja/DSC_0224.JPG",\r\n        "assets/Sub18 Nerja/DSC_0225.JPG",\r\n        "assets/Sub18 Nerja/DSC_0226.JPG",\r\n        "assets/Sub18 Nerja/DSC_0227.JPG",\r\n        "assets/Sub18 Nerja/DSC_0228.JPG",\r\n        "assets/Sub18 Nerja/DSC_0229.JPG",\r\n        "assets/Sub18 Nerja/DSC_0230.JPG",\r\n        "assets/Sub18 Nerja/DSC_0231.JPG",\r\n        "assets/Sub18 Nerja/DSC_0232.JPG",\r\n        "assets/Sub18 Nerja/DSC_0233.JPG",\r\n        "assets/Sub18 Nerja/DSC_0234.JPG",\r\n        "assets/Sub18 Nerja/DSC_0235.JPG",\r\n        "assets/Sub18 Nerja/DSC_0236.JPG",\r\n        "assets/Sub18 Nerja/DSC_0237.JPG",\r\n        "assets/Sub18 Nerja/DSC_0238.JPG",\r\n        "assets/Sub18 Nerja/DSC_0239.JPG",\r\n        "assets/Sub18 Nerja/DSC_0240.JPG",\r\n        "assets/Sub18 Nerja/DSC_0241.JPG",\r\n        "assets/Sub18 Nerja/DSC_0242.JPG",\r\n        "assets/Sub18 Nerja/DSC_0243.JPG",\r\n        "assets/Sub18 Nerja/DSC_0244.JPG",\r\n        "assets/Sub18 Nerja/DSC_0245.JPG",\r\n        "assets/Sub18 Nerja/DSC_0246.JPG",\r\n        "assets/Sub18 Nerja/DSC_0247.JPG",\r\n        "assets/Sub18 Nerja/DSC_0248.JPG",\r\n        "assets/Sub18 Nerja/DSC_0249.JPG",\r\n        "assets/Sub18 Nerja/DSC_0250.JPG",\r\n        "assets/Sub18 Nerja/DSC_0251.JPG",\r\n        "assets/Sub18 Nerja/DSC_0252.JPG",\r\n        "assets/Sub18 Nerja/DSC_0253.JPG",\r\n        "assets/Sub18 Nerja/DSC_0254.JPG",\r\n        "assets/Sub18 Nerja/DSC_0255.JPG",\r\n        "assets/Sub18 Nerja/DSC_0256.JPG",\r\n        "assets/Sub18 Nerja/DSC_0257.JPG",\r\n        "assets/Sub18 Nerja/DSC_0258.JPG",\r\n        "assets/Sub18 Nerja/DSC_0259.JPG",\r\n        "assets/Sub18 Nerja/DSC_0260.JPG",\r\n        "assets/Sub18 Nerja/DSC_0261.JPG",\r\n        "assets/Sub18 Nerja/DSC_0262.JPG",\r\n        "assets/Sub18 Nerja/DSC_0263.JPG",\r\n        "assets/Sub18 Nerja/DSC_0264.JPG",\r\n        "assets/Sub18 Nerja/DSC_0265.JPG",\r\n        "assets/Sub18 Nerja/DSC_0266.JPG",\r\n        "assets/Sub18 Nerja/DSC_0267.JPG",\r\n        "assets/Sub18 Nerja/DSC_0268.JPG",\r\n        "assets/Sub18 Nerja/DSC_0269.JPG",\r\n        "assets/Sub18 Nerja/DSC_0270.JPG",\r\n        "assets/Sub18 Nerja/DSC_0271.JPG",\r\n        "assets/Sub18 Nerja/DSC_0272.JPG",\r\n        "assets/Sub18 Nerja/DSC_0273.JPG",\r\n        "assets/Sub18 Nerja/DSC_0274.JPG",\r\n        "assets/Sub18 Nerja/DSC_0275.JPG",\r\n        "assets/Sub18 Nerja/DSC_0276.JPG",\r\n        "assets/Sub18 Nerja/DSC_0277.JPG",\r\n        "assets/Sub18 Nerja/DSC_0278.JPG",\r\n        "assets/Sub18 Nerja/DSC_0279.JPG",\r\n        "assets/Sub18 Nerja/DSC_0280.JPG",\r\n        "assets/Sub18 Nerja/DSC_0281.JPG",\r\n        "assets/Sub18 Nerja/DSC_0282.JPG",\r\n        "assets/Sub18 Nerja/DSC_0283.JPG",\r\n        "assets/Sub18 Nerja/DSC_0284.JPG",\r\n        "assets/Sub18 Nerja/DSC_0285.JPG",\r\n        "assets/Sub18 Nerja/DSC_0286.JPG",\r\n        "assets/Sub18 Nerja/DSC_0287.JPG",\r\n        "assets/Sub18 Nerja/DSC_0288.JPG",\r\n        "assets/Sub18 Nerja/DSC_0289.JPG",\r\n        "assets/Sub18 Nerja/DSC_0290.JPG",\r\n        "assets/Sub18 Nerja/DSC_0291.JPG",\r\n        "assets/Sub18 Nerja/DSC_0292.JPG",\r\n        "assets/Sub18 Nerja/DSC_0293.JPG",\r\n        "assets/Sub18 Nerja/DSC_0294.JPG",\r\n        "assets/Sub18 Nerja/DSC_0295.JPG",\r\n        "assets/Sub18 Nerja/DSC_0296.JPG",\r\n        "assets/Sub18 Nerja/DSC_0297.JPG",\r\n        "assets/Sub18 Nerja/DSC_0298.JPG",\r\n        "assets/Sub18 Nerja/DSC_0299.JPG",\r\n        "assets/Sub18 Nerja/DSC_0300.JPG",\r\n        "assets/Sub18 Nerja/DSC_0301.JPG",\r\n        "assets/Sub18 Nerja/DSC_0302.JPG",\r\n        "assets/Sub18 Nerja/DSC_0303.JPG",\r\n        "assets/Sub18 Nerja/DSC_0304.JPG",\r\n        "assets/Sub18 Nerja/DSC_0305.JPG",\r\n        "assets/Sub18 Nerja/DSC_0306.JPG",\r\n        "assets/Sub18 Nerja/DSC_0307.JPG",\r\n        "assets/Sub18 Nerja/DSC_0308.JPG",\r\n        "assets/Sub18 Nerja/DSC_0309.JPG",\r\n        "assets/Sub18 Nerja/DSC_0310.JPG",\r\n        "assets/Sub18 Nerja/DSC_0311.JPG",\r\n        "assets/Sub18 Nerja/DSC_0312.JPG",\r\n        "assets/Sub18 Nerja/DSC_0313.JPG",\r\n        "assets/Sub18 Nerja/DSC_0314.JPG",\r\n        "assets/Sub18 Nerja/DSC_0315.JPG",\r\n        "assets/Sub18 Nerja/DSC_0316.JPG",\r\n        "assets/Sub18 Nerja/DSC_0317.JPG",\r\n        "assets/Sub18 Nerja/DSC_0318.JPG",\r\n        "assets/Sub18 Nerja/DSC_0319.JPG",\r\n        "assets/Sub18 Nerja/DSC_0320.JPG",\r\n        "assets/Sub18 Nerja/DSC_0321.JPG",\r\n        "assets/Sub18 Nerja/DSC_0322.JPG",\r\n        "assets/Sub18 Nerja/DSC_0323.JPG",\r\n        "assets/Sub18 Nerja/DSC_0324.JPG",\r\n        "assets/Sub18 Nerja/DSC_0325.JPG",\r\n        "assets/Sub18 Nerja/DSC_0326.JPG",\r\n        "assets/Sub18 Nerja/DSC_0327.JPG",\r\n        "assets/Sub18 Nerja/DSC_0328.JPG",\r\n        "assets/Sub18 Nerja/DSC_0329.JPG",\r\n        "assets/Sub18 Nerja/DSC_0330.JPG",\r\n        "assets/Sub18 Nerja/DSC_0331.JPG",\r\n        "assets/Sub18 Nerja/DSC_0332.JPG",\r\n        "assets/Sub18 Nerja/DSC_0333.JPG",\r\n        "assets/Sub18 Nerja/DSC_0334.JPG",\r\n        "assets/Sub18 Nerja/DSC_0335.JPG",\r\n        "assets/Sub18 Nerja/DSC_0336.JPG",\r\n        "assets/Sub18 Nerja/DSC_0337.JPG",\r\n        "assets/Sub18 Nerja/DSC_0338.JPG",\r\n        "assets/Sub18 Nerja/DSC_0339.JPG",\r\n        "assets/Sub18 Nerja/DSC_0340.JPG",\r\n        "assets/Sub18 Nerja/DSC_0341.JPG",\r\n        "assets/Sub18 Nerja/DSC_0342.JPG",\r\n        "assets/Sub18 Nerja/DSC_0343.JPG",\r\n        "assets/Sub18 Nerja/DSC_0344.JPG",\r\n        "assets/Sub18 Nerja/DSC_0345.JPG",\r\n        "assets/Sub18 Nerja/DSC_0346.JPG",\r\n        "assets/Sub18 Nerja/DSC_0347.JPG",\r\n        "assets/Sub18 Nerja/DSC_0348.JPG",\r\n        "assets/Sub18 Nerja/DSC_0349.JPG",\r\n        "assets/Sub18 Nerja/DSC_0350.JPG",\r\n        "assets/Sub18 Nerja/DSC_0351.JPG",\r\n        "assets/Sub18 Nerja/DSC_0352.JPG",\r\n        "assets/Sub18 Nerja/DSC_0353.JPG",\r\n        "assets/Sub18 Nerja/DSC_0354.JPG",\r\n        "assets/Sub18 Nerja/DSC_0355.JPG",\r\n        "assets/Sub18 Nerja/DSC_0356.JPG",\r\n        "assets/Sub18 Nerja/DSC_0357.JPG",\r\n        "assets/Sub18 Nerja/DSC_0358.JPG",\r\n        "assets/Sub18 Nerja/DSC_0359.JPG",\r\n        "assets/Sub18 Nerja/DSC_0360.JPG",\r\n        "assets/Sub18 Nerja/DSC_0361.JPG",\r\n        "assets/Sub18 Nerja/DSC_0362.JPG",\r\n        "assets/Sub18 Nerja/DSC_0363.JPG",\r\n        "assets/Sub18 Nerja/DSC_0364.JPG",\r\n        "assets/Sub18 Nerja/DSC_0365.JPG",\r\n        "assets/Sub18 Nerja/DSC_0366.JPG",\r\n        "assets/Sub18 Nerja/DSC_0367.JPG",\r\n        "assets/Sub18 Nerja/DSC_0368.JPG",\r\n        "assets/Sub18 Nerja/DSC_0369.JPG",\r\n        "assets/Sub18 Nerja/DSC_0370.JPG",\r\n        "assets/Sub18 Nerja/DSC_0371.JPG",\r\n        "assets/Sub18 Nerja/DSC_0372.JPG",\r\n        "assets/Sub18 Nerja/DSC_0373.JPG",\r\n        "assets/Sub18 Nerja/DSC_0374.JPG",\r\n        "assets/Sub18 Nerja/DSC_0375.JPG",\r\n        "assets/Sub18 Nerja/DSC_0376.JPG",\r\n        "assets/Sub18 Nerja/DSC_0377.JPG",\r\n        "assets/Sub18 Nerja/DSC_0378.JPG",\r\n        "assets/Sub18 Nerja/DSC_0379.JPG",\r\n        "assets/Sub18 Nerja/DSC_0380.JPG",\r\n        "assets/Sub18 Nerja/DSC_0381.JPG",\r\n        "assets/Sub18 Nerja/DSC_0382.JPG",\r\n        "assets/Sub18 Nerja/DSC_0383.JPG",\r\n        "assets/Sub18 Nerja/DSC_0384.JPG",\r\n        "assets/Sub18 Nerja/DSC_0385.JPG",\r\n        "assets/Sub18 Nerja/DSC_0386.JPG",\r\n        "assets/Sub18 Nerja/DSC_0387.JPG",\r\n        "assets/Sub18 Nerja/DSC_0388.JPG",\r\n        "assets/Sub18 Nerja/DSC_0389.JPG",\r\n        "assets/Sub18 Nerja/DSC_0390.JPG",\r\n        "assets/Sub18 Nerja/DSC_0391.JPG",\r\n        "assets/Sub18 Nerja/DSC_0392.JPG",\r\n        "assets/Sub18 Nerja/DSC_0393.JPG",\r\n        "assets/Sub18 Nerja/DSC_0394.JPG",\r\n        "assets/Sub18 Nerja/DSC_0395.JPG",\r\n        "assets/Sub18 Nerja/DSC_0396.JPG",\r\n        "assets/Sub18 Nerja/DSC_0397.JPG",\r\n        "assets/Sub18 Nerja/DSC_0398.JPG",\r\n        "assets/Sub18 Nerja/DSC_0399.JPG",\r\n        "assets/Sub18 Nerja/DSC_0400.JPG",\r\n        "assets/Sub18 Nerja/DSC_0401.JPG",\r\n        "assets/Sub18 Nerja/DSC_0402.JPG",\r\n        "assets/Sub18 Nerja/DSC_0403.JPG",\r\n        "assets/Sub18 Nerja/DSC_0404.JPG",\r\n        "assets/Sub18 Nerja/DSC_0405.JPG",\r\n        "assets/Sub18 Nerja/DSC_0406.JPG",\r\n        "assets/Sub18 Nerja/DSC_0407.JPG",\r\n        "assets/Sub18 Nerja/DSC_0408.JPG",\r\n        "assets/Sub18 Nerja/DSC_0409.JPG",\r\n        "assets/Sub18 Nerja/DSC_0410.JPG",\r\n        "assets/Sub18 Nerja/DSC_0411.JPG"\r\n      ]
    },
    {
      id: "and-sub23-st",
      titulo: "Campeonato de Andalucía Individual Sub-23 Short Track",
      modalidad: "campeonato",
      competicion: "Campeonato de Andalucía Individual Sub-23 Short Track",
      fecha: "Short Track",
      imagen: "assets/andalucia-sub23-short-track.jpg",
      descripcion: "Galería completa del Campeonato de Andalucía Individual Sub-23 en pista cubierta. Accede al álbum de Google Drive para descargar tus fotos.",
      driveUrl: "https://drive.google.com/drive/folders/19n4ISOL3pb7grjyJ2vBOLmeRZmo5huvg?usp=sharing",
      fotos: [\r\n        "assets/Sub 23 individual/Aitor y rebeca.jpg",\r\n        "assets/Sub 23 individual/DSC_0017.JPG",\r\n        "assets/Sub 23 individual/DSC_0018.JPG",\r\n        "assets/Sub 23 individual/DSC_0019.JPG",\r\n        "assets/Sub 23 individual/DSC_0020.JPG",\r\n        "assets/Sub 23 individual/DSC_0020.png",\r\n        "assets/Sub 23 individual/DSC_0026.JPG",\r\n        "assets/Sub 23 individual/DSC_0027.JPG",\r\n        "assets/Sub 23 individual/DSC_0034.JPG",\r\n        "assets/Sub 23 individual/DSC_0040.JPG",\r\n        "assets/Sub 23 individual/DSC_0041.JPG",\r\n        "assets/Sub 23 individual/DSC_0051.JPG",\r\n        "assets/Sub 23 individual/DSC_0057.JPG",\r\n        "assets/Sub 23 individual/DSC_0058.JPG",\r\n        "assets/Sub 23 individual/DSC_0067.JPG",\r\n        "assets/Sub 23 individual/DSC_0068.JPG",\r\n        "assets/Sub 23 individual/DSC_0083.JPG",\r\n        "assets/Sub 23 individual/DSC_0092.JPG",\r\n        "assets/Sub 23 individual/DSC_0098.JPG",\r\n        "assets/Sub 23 individual/DSC_0109.JPG",\r\n        "assets/Sub 23 individual/DSC_0121.JPG",\r\n        "assets/Sub 23 individual/DSC_0123.JPG",\r\n        "assets/Sub 23 individual/DSC_0131.JPG",\r\n        "assets/Sub 23 individual/DSC_0133.JPG",\r\n        "assets/Sub 23 individual/DSC_0156.JPG",\r\n        "assets/Sub 23 individual/DSC_0192.JPG",\r\n        "assets/Sub 23 individual/DSC_0193.JPG",\r\n        "assets/Sub 23 individual/DSC_0203.JPG",\r\n        "assets/Sub 23 individual/DSC_0209.JPG",\r\n        "assets/Sub 23 individual/DSC_0212.JPG",\r\n        "assets/Sub 23 individual/DSC_0243.JPG",\r\n        "assets/Sub 23 individual/DSC_0263.JPG",\r\n        "assets/Sub 23 individual/DSC_0267.JPG",\r\n        "assets/Sub 23 individual/Rebeca MMP.png"\r\n      ]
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
      driveUrl: "https://drive.google.com/drive/folders/1M0326cEjDdSTAWup_QDL33p8t1Jur6CC?usp=sharing",
      fotos: [\r\n        "assets/sub 18 individual 2026/DSC_0025.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0026.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0027.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0036.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0037.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0043.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0098.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0126.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0178.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0179.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0253.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0254.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0263.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0271.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0272.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0273.JPG",\r\n        "assets/sub 18 individual 2026/DSC_0274.JPG"\r\n      ]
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
