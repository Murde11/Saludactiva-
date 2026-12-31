// ============================================================
//  CONFIGURACIÓN DEL SITIO — edita este archivo y ejecuta:
//  node build.mjs
// ============================================================

export const SITE = {
  name: 'SaludActiva',
  domain: 'murde11.github.io',          // ← dominio (sin https:// ni ruta)
  url: 'https://murde11.github.io/Saludactiva-', // ← URL base del sitio (canonical, sitemap, datos estructurados)
  locale: 'es_ES',
  lang: 'es',
  tagline: 'Salud, nutrición y entrenamiento explicados fácil',
  description:
    'Guías prácticas y basadas en evidencia sobre entrenamiento, nutrición, pérdida de peso y bienestar. Calculadoras gratuitas y rutinas para empezar hoy.',
  email: 'hola@saludactiva.fit',
  twitter: '',                          // @tuusuario (opcional)
  themeColor: '#128a63',
  founded: '2026',
  buildDate: '2026-12-31',              // se usa como lastmod del sitemap

  // ---- Google AdSense ----------------------------------------
  // 1) Sustituye ca-pub-0000000000000000 por tu ID de editor real.
  // 2) Crea unidades de anuncio en AdSense y pega sus data-ad-slot.
  // Mientras el ID siga siendo de ceros, el sitio muestra marcadores
  // de "espacio publicitario" y NO carga scripts de Google.
  adsense: {
    client: 'ca-pub-0000000000000000',
    slots: {
      top: '',          // anuncio horizontal arriba del contenido
      inArticle: '',    // anuncio dentro del artículo
      bottom: '',       // anuncio antes del pie de página
    },
  },

  // ---- Google Analytics 4 (opcional) --------------------------
  ga4: '',              // p. ej. 'G-XXXXXXXXXX' (solo se carga si el usuario acepta cookies)

  // ---- Autoría / E-E-A-T -------------------------------------
  // Recomendación: usa el nombre de una persona real con formación
  // sanitaria y añade su titulación. Ej.: "Dra. Ana Pérez, dietista-nutricionista".
  // No inventes credenciales: Google penaliza el contenido YMYL sin autoría real.
  author: {
    name: 'Equipo Editorial de SaludActiva',
    role: 'Redacción y revisión de contenidos',
    bio: 'Contenidos elaborados por el equipo de SaludActiva a partir de guías clínicas, revisiones sistemáticas y organismos de referencia (OMS, EFSA, ACSM). Sustituye este texto por la biografía y titulación de tu autor o revisor sanitario real.',
  },
};

// No toques esto: detecta si AdSense está configurado de verdad.
export const ADS_ENABLED = !/^ca-pub-0+$/.test(SITE.adsense.client);
