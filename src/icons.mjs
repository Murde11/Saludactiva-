// Iconos SVG en línea (estilo línea, 24×24, heredan currentColor).
// Sin dependencias externas: cero peticiones y máxima velocidad.

const wrap = (body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${body}</svg>`;

export const ICONS = {
  dumbbell: wrap('<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>'),
  apple: wrap('<path d="M12 7.2c-2.9 0-5.1 2.2-5.1 5.4 0 3.5 2.3 7.2 5.1 7.2s5.1-3.7 5.1-7.2c0-3.2-2.2-5.4-5.1-5.4Z"/><path d="M12 7.2c0-2 1-3.4 3-4"/><path d="M12 7.2c-1.5-.3-2.7-1.1-3.4-2.4"/>'),
  'trending-down': wrap('<path d="m3 7 6 6 4-4 8 8"/><path d="M21 17h-6M21 17v-6"/>'),
  'heart-pulse': wrap('<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1Z"/><path d="M3.4 12.4h4.2l1.4-2.8 2.8 5.6 1.9-3.6 1.1.8h5.8"/>'),
  calculator: wrap('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 7.5h6M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>'),
  footprints: wrap('<path d="M7.6 13.2c-1.6 0-2.6-1.2-2.6-2.8 0-2.3.9-5 2.5-5 1.5 0 2.3 1.9 2.3 4.4 0 2.1-.8 3.4-2.2 3.4Z"/><path d="M5.8 15.6h3.1"/><path d="M16.9 21.2c-1.5 0-2.3-1.3-2.3-3.4 0-2.5.8-4.4 2.3-4.4 1.6 0 2.5 2.7 2.5 5 0 1.6-1 2.8-2.5 2.8Z"/><path d="M15.3 22.9h3"/>'),
  'pull-up': wrap('<path d="M4 3.5h16"/><path d="M8 3.5v3.2M16 3.5v3.2"/><circle cx="12" cy="9.4" r="1.9"/><path d="M8 6.7 10.4 9M16 6.7 13.6 9"/><path d="M12 11.3v4.2"/><path d="m12 15.5-2 4.5M12 15.5l2 4.5"/>'),
  flame: wrap('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
  drop: wrap('<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>'),
  activity: wrap('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'),
  egg: wrap('<path d="M12 3c3.4 0 6.5 5.1 6.5 9.6a6.5 6.5 0 0 1-13 0C5.5 8.1 8.6 3 12 3Z"/>'),
  check: wrap('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  'arrow-right': wrap('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  mail: wrap('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.6 7.2 8.4 6 8.4-6"/>'),
  clock: wrap('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>'),
  shield: wrap('<path d="M12 3 5 6v6c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'),
  heart: wrap('<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1Z"/>'),
  book: wrap('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/>'),
  users: wrap('<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7.5" r="3.5"/><path d="M22 20v-1.5a4 4 0 0 0-3-3.87M16 4.13a3.5 3.5 0 0 1 0 6.74"/>'),
};

// Marca gráfica de SaludActiva (corazón + pulso)
export function logoMark(size = 38) {
  return `<svg class="brand-mark" width="${size}" height="${size}" viewBox="0 0 40 40" role="img" aria-label="Logotipo de SaludActiva">
    <rect width="40" height="40" rx="12" fill="#0f6b4f"/>
    <path d="M20 31s-9.5-5.4-9.5-12.2A5.3 5.3 0 0 1 20 15.2a5.3 5.3 0 0 1 9.5 3.6C29.5 25.6 20 31 20 31Z" fill="#c9f26b"/>
    <path d="M10.5 22.2h5l2-4.2 3.2 8 2.2-4.6h6.6" fill="none" stroke="#0b3d2e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

export function icon(name, cls = '') {
  const svg = ICONS[name] || ICONS.check;
  return cls ? svg.replace('<svg ', `<svg class="${cls}" `) : svg;
}
