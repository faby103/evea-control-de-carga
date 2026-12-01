const SHEET_ID = '1C4vqotZtILTHRSFhQB8ledDFvYXwirq5uM9Y0QstVKc';
const SHEET_GID = '2079314614';
const GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${SHEET_GID}`;
const DUDAS_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1&tq=${encodeURIComponent('select *')}&sheet=${encodeURIComponent('Dudas')}`;
const DUDAS_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&tq=${encodeURIComponent('select *')}&sheet=${encodeURIComponent('Dudas')}`;
const CACHE_KEY = 'evea_vehicles_cache_v6020';
const DUDAS_CACHE_KEY = 'evea_dudas_cache_v6020';
const THEME_KEY = 'evea_theme_pref_v60';

// Web App de Google Apps Script / Google Sheets conectada a la hoja "EVEA Contador de Visitas DB".
const DRIVE_COUNTER_API_URL = 'https://script.google.com/macros/s/AKfycbxbTEUnkR_wLzDGz3ST3KUcoWkaw9rmK14N9eZzPNJ2ORbz5LtbkAjOK51yQsjyIUjcjA/exec';
const COUNTER_KEY = 'evea-control-carga';

const WHATSAPP_NUMBER = '5493410000000';
const INSTAGRAM_URL = 'https://www.instagram.com/evea.movilidad?jplx=c25yMXBlNjEyZW53';

// Íconos flat SVG chicos (0.88em: proporcionales al texto y con stroke="currentColor")
const ICONS = {
  sun: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  moon: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  pause: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  play: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  grid: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  bolt: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  plug: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a6 6 0 0 1-12 0V8z"/></svg>'
};

const FLYERS = [
  {
    id: 'ad-sponsor',
    img: 'images/0001.jpeg',
    title: '¿Querés publicitar en EVEA?',
    desc: 'Mostrá tu marca, cargadores, seguros o concesionaria frente a conductores EV y PHEV.',
    ctaText: 'Consultar por WhatsApp',
    ctaType: 'wa',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola! Vi el espacio de publicidad en EVEA Control de Carga y quiero consultar tarifas y disponibilidad.')}`
  },
  {
    id: 'ig-promo',
    img: 'images/0002.jpeg',
    title: 'Seguí @evea.movilidad en Instagram',
    desc: 'Novedades de autos eléctricos e híbridos enchufables, pruebas y contenido diario.',
    ctaText: 'Ir a Instagram',
    ctaType: 'ig',
    href: INSTAGRAM_URL
  },
  {
    id: 'ad-chargers',
    img: 'images/0001.jpeg',
    title: 'Wallboxes y cargadores domiciliarios',
    desc: 'Espacio ideal para marcas de cargadores de 3.5 kW a 7.4 kW y tableros de protección.',
    ctaText: 'Reservar espacio',
    ctaType: 'primary',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola! Me interesa publicitar cargadores / soluciones EV en EVEA.')}`
  }
];

const FALLBACK_VEHICLES = [
  { id: 'byd-dolphin-mini', name: 'BYD Dolphin Mini', type: 'BEV', cap: 30.08, autonomy: 280, maxAcKw: 7.0, maxBattKw: 6.6, chargeCycles: 3500, imageUrl: '', notes: 'Líder BEV en Argentina (versión GS 43,2 kWh; AC doméstico monofásico habitual hasta ~6,6-7 kW)' },
  { id: 'byd-yuan-pro', name: 'BYD Yuan Pro', type: 'BEV', cap: 45.12, autonomy: 380, maxAcKw: 7.0, maxBattKw: 6.6, chargeCycles: 3500, imageUrl: '', notes: 'Top BEV Argentina; admitiría hasta ~7 kW en AC' },
  { id: 'chevrolet-spark-euv', name: 'Chevrolet Spark EUV', type: 'BEV', cap: 42.0, autonomy: 360, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top BEV Argentina; cargador AC de referencia ~6,6 kW' },
  { id: 'jmev-easy3', name: 'JMEV Easy 3', type: 'BEV', cap: 30.24, autonomy: 330, maxAcKw: 3.2, maxBattKw: 3.0, chargeCycles: 2500, imageUrl: '', notes: 'Tope real en batería ~3,0 kW' },
  { id: 'arcfox-t1', name: 'Arcfox T1', type: 'BEV', cap: 33.4, autonomy: 320, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top BEV Argentina; verificar ficha AC exacta según versión' },
  { id: 'arcfox-s5', name: 'Arcfox S5', type: 'BEV', cap: 65.0, autonomy: 520, maxAcKw: 7.4, maxBattKw: 7.0, chargeCycles: 2500, imageUrl: '', notes: 'Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha' },
  { id: 'arcfox-t5', name: 'Arcfox T5', type: 'BEV', cap: 65.0, autonomy: 520, maxAcKw: 7.4, maxBattKw: 7.0, chargeCycles: 2500, imageUrl: '', notes: 'Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha' },
  { id: 'gac-aion-ut', name: 'GAC Aion UT Premium', type: 'BEV', cap: 60.0, autonomy: 500, maxAcKw: 7.4, maxBattKw: 7.0, chargeCycles: 3500, imageUrl: '', notes: 'Batería 60 kWh; aprovecha carga monofásica hasta ~7,0 kW (32 A)' },
  { id: 'dongfeng-box', name: 'Dongfeng Box', type: 'BEV', cap: 42.3, autonomy: 340, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha' },
  { id: 'geely-ex5', name: 'Geely EX5', type: 'BEV', cap: 60.22, autonomy: 430, maxAcKw: 7.4, maxBattKw: 7.0, chargeCycles: 3500, imageUrl: '', notes: 'Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha' },
  { id: 'byd-atto-2', name: 'BYD Atto 2 PHEV', type: 'PHEV', cap: 18.3, autonomy: 90, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Líder PHEV Argentina; batería chica de híbrido enchufable, ajustar kWh y kW exactos' },
  { id: 'byd-song-pro', name: 'BYD Song Pro DM-i', type: 'PHEV', cap: 18.3, autonomy: 100, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC de la versión comercializada' },
  { id: 'chevrolet-captiva-phev', name: 'Chevrolet Captiva PHEV', type: 'PHEV', cap: 20.5, autonomy: 95, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica local' },
  { id: 'changan-cs55-plus-phev', name: 'Changan CS55 Plus PHEV', type: 'PHEV', cap: 18.4, autonomy: 100, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica local' },
  { id: 'jetour-t1-phev', name: 'Jetour T1 PHEV', type: 'PHEV', cap: 26.7, autonomy: 130, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica local' },
  { id: 'byd-shark', name: 'BYD Shark', type: 'PHEV', cap: 29.58, autonomy: 100, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Pickup PHEV top en Argentina; ajustar tope AC según ficha oficial' },
  { id: 'byd-seal-u-dmi', name: 'BYD Seal U DM-i', type: 'PHEV', cap: 18.3, autonomy: 80, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según versión' },
  { id: 'chery-tiggo-7-phev', name: 'Chery Tiggo 7 PHEV', type: 'PHEV', cap: 19.27, autonomy: 90, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 2000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica' },
  { id: 'chery-arrizo-8-phev', name: 'Chery Arrizo 8 PHEV', type: 'PHEV', cap: 18.7, autonomy: 105, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 2000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica' },
  { id: 'jac-js6-phev', name: 'JAC JS6 PHEV', type: 'PHEV', cap: 21.6, autonomy: 100, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica' },
  { id: 'leapmotor-b10-phev', name: 'Leapmotor B10 REEV (PHEV)', type: 'PHEV', cap: 18.8, autonomy: 105, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Híbrido enchufable de autonomía extendida (EREV/REEV); batería LFP 18,8 kWh y carga AC hasta ~6,6 kW' },
  { id: 'leapmotor-c10-phev', name: 'Leapmotor C10 REEV (PHEV)', type: 'PHEV', cap: 28.4, autonomy: 145, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'Híbrido enchufable de autonomía extendida (REEV); batería LFP 28,4 kWh y carga AC OBC hasta 6,6 kW' },
  { id: 'baic-bj30-phev', name: 'BAIC BJ30 Híbrido / Enchufable', type: 'PHEV', cap: 18.0, autonomy: 90, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 1800, imageUrl: '', notes: 'SUV enchufable/híbrido de referencia; ajustar capacidad kWh y tope AC según ficha técnica local' },
  { id: 'baic-bj40-phev', name: 'BAIC BJ40 Enchufable', type: 'PHEV', cap: 20.5, autonomy: 95, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 1800, imageUrl: '', notes: 'Todoterreno enchufable de referencia; ajustar capacidad kWh y tope AC según ficha técnica local' },
  { id: 'smart-1-bev', name: 'Smart #1 Eléctrico (BEV)', type: 'BEV', cap: 66.0, autonomy: 440, maxAcKw: 7.4, maxBattKw: 7.0, chargeCycles: 2000, imageUrl: '', notes: 'SUV compacto 100% eléctrico de referencia (batería ~66 kWh; carga AC monofásica hasta ~7,4 kW según versión)' },
  { id: 'dfsk-e5-plus-phev', name: 'DFSK E5 Plus (PHEV)', type: 'PHEV', cap: 18.0, autonomy: 97, maxAcKw: 6.6, maxBattKw: 6.6, chargeCycles: 3000, imageUrl: '', notes: 'SUV PHEV 7 plazas; batería LiFePO4 ~18 kWh, hasta 97 km WLTC eléctrico y carga AC hasta 6,6 kW' },
  { id: 'ds7-e-tense-phev', name: 'DS 7 E-Tense (PHEV)', type: 'PHEV', cap: 14.2, autonomy: 63, maxAcKw: 7.4, maxBattKw: 7.4, chargeCycles: 1500, imageUrl: '', notes: 'SUV PHEV 4x4 300 CV; batería 14,2 kWh, hasta 63 km WLTP eléctrico y cargador AC hasta 7,4 kW (32 A)' },
  { id: 'renault-megane-e-tech-bev', name: 'Renault Megane E-Tech (BEV)', type: 'BEV', cap: 60.0, autonomy: 450, maxAcKw: 7.4, maxBattKw: 7.0, chargeCycles: 1800, imageUrl: '', notes: '100% eléctrico (220 CV, 450 km WLTP); batería 60 kWh, carga AC hasta 7,4 kW y rápida DC hasta 130 kW' }
];

const AUTONOMY_BY_ID = Object.fromEntries(FALLBACK_VEHICLES.map(v => [v.id, v.autonomy]));
const CYCLES_BY_ID = Object.fromEntries(FALLBACK_VEHICLES.map(v => [v.id, v.chargeCycles]));

const FALLBACK_DUDAS = [
  {
    id: 'duda-1',
    pregunta: '¿Qué significa un ciclo de carga en la batería?',
    respuesta: 'Un ciclo equivale a utilizar y recargar el 100 % de la capacidad total de la batería, aunque sea en cargas parciales (por ejemplo, dos cargas del 50 % suman 1 ciclo). Al cumplir los ciclos estimados, la batería suele conservar alrededor del 70–80 % de su salud original.'
  },
  {
    id: 'duda-2',
    pregunta: '¿Conviene cargar todos los días al 80 % o al 100 %?',
    respuesta: 'Para uso diario se recomienda cargar hasta el 80 % para reducir el estrés químico y prolongar la vida útil. En baterías LFP (como BYD Blade o Aion) conviene hacer una carga completa al 100 % una vez por semana o cada 15 días para calibrar el BMS.'
  },
  {
    id: 'duda-3',
    pregunta: '¿Por qué el auto carga a menos potencia que mi cargador de 7,4 kW (32 A)?',
    respuesta: 'La velocidad real la define el valor más bajo entre el cargador de pared, el cargador interno del auto (OBC en AC) y el límite que admite la batería según temperatura y porcentaje de carga.'
  },
  {
    id: 'duda-4',
    pregunta: '¿Por qué la energía tomada de la red es mayor que los kWh que entran a la batería?',
    respuesta: 'Durante la conversión de corriente alterna (220 V AC) a corriente continua (DC) y la gestión térmica del vehículo se pierde aproximadamente un 10 % de energía, por eso la calculadora estima ~90 % de eficiencia.'
  },
  {
    id: 'duda-5',
    pregunta: '¿Puedo cargar con un toma común de 10 A?',
    respuesta: 'Sí, para cargas ocasionales o nocturnas lentas (~2,2 kW), siempre que el tomacorriente y el cableado estén en buen estado y con puesta a tierra. Para uso diario en baterías grandes se recomienda un circuito dedicado de 32 A con protecciones térmicas y disyuntor.'
  },
  {
    id: 'duda-6',
    pregunta: '¿Las baterías de los autos eléctricos se arruinan rápido?',
    respuesta: 'No. Están diseñadas para durar muchos años. Como cualquier batería, pierden capacidad gradualmente, pero cuentan con sistemas de gestión que controlan temperatura, carga y funcionamiento.'
  }
];

const DEFAULT_VEHICLE_IMAGE = 'images/citycar.jpeg';

function normalizeVehicleImageUrl(rawUrl) {
  const clean = String(rawUrl || '').trim();
  if (!clean) return DEFAULT_VEHICLE_IMAGE;

  const driveMatch =
    clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (clean.includes('drive.google.com') && driveMatch) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}=w1200`;
  }
  return clean;
}

let vehicles = [];
let dudas = [];
let currentFilter = 'ALL';

const elVehicleSelect = document.getElementById('vehicleSelect');
const elSocStart = document.getElementById('socStart');
const elSocEnd = document.getElementById('socEnd');
const elKwhPrice = document.getElementById('kwhPrice');
const elAmpsSelect = document.getElementById('ampsSelect');
const elSpecBanner = document.getElementById('vehicleSpecBanner');
const elCatalogBody = document.getElementById('catalogBody');
const elCatalogCards = document.getElementById('catalogCards');
const elCatalogCountLabel = document.getElementById('catalogCountLabel');
const elSyncStatus = document.getElementById('syncStatus');
const elSearchInput = document.getElementById('searchInput');
const elThemeToggle = document.getElementById('themeToggle');
const elPromoCard = document.getElementById('promoCard');
const elPromoToggle = document.getElementById('promoToggle');
const elPromoTrack = document.getElementById('promoTrack');
const elDudasList = document.getElementById('dudasList');
const elDudasSearchInput = document.getElementById('dudasSearchInput');
const elDudasCountLabel = document.getElementById('dudasCountLabel');
const elDudasJumpBtn = document.getElementById('dudasJumpBtn');

function sortVehiclesAlphabetically(list) {
  return [...list].sort((a, b) =>
    String(a.name || '').localeCompare(String(b.name || ''), 'es', { sensitivity: 'base' })
  );
}

function applyTheme(theme) {
  const mode = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem(THEME_KEY, mode);
  elThemeToggle.innerHTML = mode === 'dark'
    ? `${ICONS.sun}<span>Tema claro</span>`
    : `${ICONS.moon}<span>Tema oscuro</span>`;
}

function renderFlyers() {
  const loopList = [...FLYERS, ...FLYERS];
  elPromoTrack.innerHTML = loopList.map(item => `
    <article class="flyer-slide">
      <img src="${item.img}" alt="${item.title || 'Flyer EVEA'}" loading="lazy" />
    </article>
  `).join('');
}

function parseNum(val) {
  if (val === null || val === undefined || val === '') return NaN;
  if (typeof val === 'number') return val;
  const cleaned = String(val).replace(/[^0-9.,-]/g, '').replace(',', '.');
  return parseFloat(cleaned);
}

function extractAutonomyFromNotes(notes) {
  if (!notes) return null;
  const match = String(notes).match(/(\d{2,3})\s*km/i);
  return match ? parseInt(match[1], 10) : null;
}

function resolveAutonomy(rowObj) {
  for (const key of ['autonomy', 'autonomia', 'km', 'range', 'wltp', 'nedc']) {
    if (rowObj[key] !== undefined && rowObj[key] !== null && rowObj[key] !== '') {
      const n = parseNum(rowObj[key]);
      if (!isNaN(n) && n > 0) return Math.round(n);
    }
  }
  const fromNotes = extractAutonomyFromNotes(rowObj.notes);
  if (fromNotes) return fromNotes;
  if (rowObj.id && AUTONOMY_BY_ID[rowObj.id]) return AUTONOMY_BY_ID[rowObj.id];
  const cap = parseNum(rowObj.cap) || 0;
  const type = String(rowObj.type || 'BEV').toUpperCase();
  return type === 'PHEV' ? Math.round(cap * 5.0) : Math.round(cap * 7.5);
}

function resolveChargeCycles(rowObj) {
  for (const key of ['chargecycles', 'ciclos', 'ciclosdecarga', 'ciclos_carga', 'cycles']) {
    if (rowObj[key] !== undefined && rowObj[key] !== null && rowObj[key] !== '') {
      const n = parseNum(rowObj[key]);
      if (!isNaN(n) && n > 0) return Math.round(n);
    }
  }
  if (rowObj.id && CYCLES_BY_ID[rowObj.id]) return CYCLES_BY_ID[rowObj.id];
  const type = String(rowObj.type || 'BEV').toUpperCase();
  return type === 'PHEV' ? 3000 : 2500;
}

function fmtNum(n, dec = 1) {
  return Number(n).toLocaleString('es-AR', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec
  });
}

function populateVehicleSelect() {
  const prevId = elVehicleSelect.value;
  elVehicleSelect.innerHTML = '';

  const sorted = sortVehiclesAlphabetically(vehicles);
  const bevGroup = document.createElement('optgroup');
  bevGroup.label = '100% Eléctricos (BEV)';
  const phevGroup = document.createElement('optgroup');
  phevGroup.label = 'Híbridos Enchufables (PHEV)';

  sorted.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.id;
    const autTxt = v.autonomy ? ` • ~${v.autonomy} km` : '';
    opt.textContent = `${v.name} (${fmtNum(v.cap, 1)} kWh${autTxt})`;
    if (v.type === 'PHEV') phevGroup.appendChild(opt);
    else bevGroup.appendChild(opt);
  });

  if (bevGroup.children.length) elVehicleSelect.appendChild(bevGroup);
  if (phevGroup.children.length) elVehicleSelect.appendChild(phevGroup);

  if (prevId && sorted.some(v => v.id === prevId)) {
    elVehicleSelect.value = prevId;
  } else if (sorted.some(v => v.id === 'gac-aion-ut')) {
    elVehicleSelect.value = 'gac-aion-ut';
  }
}

function calculate() {
  const v = vehicles.find(item => item.id === elVehicleSelect.value) || vehicles[0];
  if (!v) return;

  let start = Math.max(0, Math.min(99, parseFloat(elSocStart.value) || 0));
  let end = Math.max(1, Math.min(100, parseFloat(elSocEnd.value) || 0));
  if (end <= start) end = Math.min(100, start + 1);

  const price = Math.max(0, parseFloat(elKwhPrice.value) || 0);
  const amps = parseFloat(elAmpsSelect.value) || 32;
  const chargerKw = (amps * 220) / 1000;

  const deltaPct = (end - start) / 100;
  const netKwh = v.cap * deltaPct;
  const gridKwh = netKwh / 0.90;
  const cost = gridKwh * price;

  const effectiveKw = Math.min(chargerKw, v.maxAcKw || chargerKw, v.maxBattKw || chargerKw);
  const hours = effectiveKw > 0 ? (netKwh / effectiveKw) : 0;
  const totalMins = Math.round(hours * 60);
  const hh = Math.floor(totalMins / 60);
  const mm = totalMins % 60;

  const baseAutonomy = v.autonomy || 0;
  const gainedKm = Math.round(baseAutonomy * deltaPct);
  const cyclesVal = resolveChargeCycles(v);

  const cardImgEl = document.getElementById('vehicleCardImg');
  const cardTypeEl = document.getElementById('vehicleCardType');
  const cardNotesEl = document.getElementById('vehicleCardNotes');

  if (cardImgEl) {
    const targetImg = normalizeVehicleImageUrl(v.imageUrl);
    cardImgEl.onerror = () => {
      if (cardImgEl.getAttribute('src') !== DEFAULT_VEHICLE_IMAGE) {
        cardImgEl.src = DEFAULT_VEHICLE_IMAGE;
      }
    };
    cardImgEl.src = targetImg;
    cardImgEl.alt = v.name || 'Vehículo eléctrico';
  }
  if (cardTypeEl) cardTypeEl.textContent = v.type || 'BEV';
  if (cardNotesEl) cardNotesEl.textContent = v.notes || '';

  elSpecBanner.innerHTML = `
    <span><strong>${v.name}</strong> (${v.type})</span>
    <span>Batería: <strong>${fmtNum(v.cap, 2)} kWh</strong></span>
    <span>Autonomía ref.: <strong>${baseAutonomy ? baseAutonomy + ' km' : '—'}</strong></span>
    <span>Tope AC / Bat.: <strong>${fmtNum(v.maxAcKw, 1)} / ${fmtNum(v.maxBattKw, 1)} kW</strong></span>
    <span>Ciclos de carga: <strong>~${cyclesVal.toLocaleString('es-AR')} ciclos</strong></span>
  `;

  document.getElementById('resGridKwh').textContent = `${fmtNum(gridKwh, 1)} kWh`;
  document.getElementById('resNetKwh').textContent = `${fmtNum(netKwh, 1)} kWh netos a batería`;

  document.getElementById('resCost').textContent = `$ ${Math.round(cost).toLocaleString('es-AR')}`;
  document.getElementById('resCostPerKm').textContent = gainedKm > 0
    ? `~$ ${fmtNum(cost / gainedKm, 1)} por km cargado`
    : 'Tarifa aplicada';

  document.getElementById('resTime').textContent = hh > 0 ? `${hh} h ${mm} min` : `${mm} min`;
  document.getElementById('resEffPower').textContent = `Potencia efectiva: ${fmtNum(effectiveKw, 1)} kW`;

  document.getElementById('resRangeGain').textContent = baseAutonomy ? `+${gainedKm} km` : '—';
  document.getElementById('resRangeTotal').textContent = baseAutonomy
    ? `Ref. 100 %: ${baseAutonomy} km (${v.type === 'PHEV' ? 'modo eléctrico' : 'BEV'})`
    : 'Sin dato de autonomía';
}

function updateFilterButtons() {
  const bevCount = vehicles.filter(v => v.type === 'BEV').length;
  const phevCount = vehicles.filter(v => v.type === 'PHEV').length;

  const btnAll = document.querySelector('[data-filter="ALL"]');
  const btnBev = document.querySelector('[data-filter="BEV"]');
  const btnPhev = document.querySelector('[data-filter="PHEV"]');

  if (btnAll) btnAll.innerHTML = `${ICONS.grid}<span>Todos</span>`;
  if (btnBev) btnBev.innerHTML = `${ICONS.bolt}<span>Eléctricos BEV (${bevCount})</span>`;
  if (btnPhev) btnPhev.innerHTML = `${ICONS.plug}<span>Enchufables PHEV (${phevCount})</span>`;
}

function renderCatalog() {
  updateFilterButtons();

  const q = (elSearchInput.value || '').trim().toLowerCase();
  const filtered = sortVehiclesAlphabetically(
    vehicles.filter(v => {
      const matchType = currentFilter === 'ALL' || v.type === currentFilter;
      const matchQuery = !q ||
        v.name.toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q) ||
        (v.notes && v.notes.toLowerCase().includes(q));
      return matchType && matchQuery;
    })
  );

  const bevCount = vehicles.filter(v => v.type === 'BEV').length;
  const phevCount = vehicles.filter(v => v.type === 'PHEV').length;
  elCatalogCountLabel.textContent = `Base activa: ${vehicles.length} vehículos (${bevCount} BEV + ${phevCount} PHEV) • Mostrando ${filtered.length} • Orden alfabético A–Z`;

  elCatalogBody.innerHTML = filtered.map(v => {
    const cycles = resolveChargeCycles(v);
    return `
      <tr data-vehicle-id="${v.id}" title="Clic para calcular carga de ${v.name}">
        <td><strong>${v.name}</strong></td>
        <td><span class="pill-type ${v.type === 'PHEV' ? 'pill-phev' : 'pill-bev'}">${v.type}</span></td>
        <td>${fmtNum(v.cap, 2)} kWh</td>
        <td><span class="pill-autonomy">${v.autonomy ? v.autonomy + ' km' : '—'}</span></td>
        <td>${fmtNum(v.maxAcKw, 1)} / ${fmtNum(v.maxBattKw, 1)} kW</td>
        <td><span class="pill-cycles">~${cycles.toLocaleString('es-AR')}</span></td>
        <td style="color: var(--muted); font-size: 0.82rem;">${v.notes || ''}</td>
      </tr>
    `;
  }).join('');

  elCatalogCards.innerHTML = filtered.map(v => {
    const imgSrc = normalizeVehicleImageUrl(v.imageUrl);
    const cycles = resolveChargeCycles(v);
    return `
      <article class="info-card-item" data-vehicle-id="${v.id}" title="Clic para calcular carga de ${v.name}">
        <div class="info-card-media">
          <img
            src="${imgSrc}"
            alt="${v.name || 'Vehículo eléctrico'}"
            onerror="if (this.getAttribute('src') !== '${DEFAULT_VEHICLE_IMAGE}') { this.src = '${DEFAULT_VEHICLE_IMAGE}'; }"
          />
        </div>
        <div class="info-card-body">
          <div class="info-card-top">
            <strong>${v.name}</strong>
            <span class="pill-type ${v.type === 'PHEV' ? 'pill-phev' : 'pill-bev'}">${v.type}</span>
          </div>
          <div class="info-card-meta">
            <div><span>Batería</span><strong>${fmtNum(v.cap, 2)} kWh</strong></div>
            <div><span>Autonomía ref.</span><span class="pill-autonomy">${v.autonomy ? v.autonomy + ' km' : '—'}</span></div>
            <div><span>Tope AC / Bat.</span><strong>${fmtNum(v.maxAcKw, 1)} / ${fmtNum(v.maxBattKw, 1)} kW</strong></div>
            <div><span>Ciclos de carga</span><strong>~${cycles.toLocaleString('es-AR')} ciclos</strong></div>
          </div>
          ${v.notes ? `<div class="info-card-notes">${v.notes}</div>` : ''}
        </div>
      </article>
    `;
  }).join('');
}

async function syncFromGoogleSheets(force = false) {
  elSyncStatus.textContent = 'Fuente: consultando Google Sheets en vivo...';
  try {
    const cacheBuster = force ? `&_cb=${Date.now()}` : '';
    const res = await fetch(`${GVIZ_URL}${cacheBuster}`, { cache: 'no-store' });
    const text = await res.text();
    const jsonStr = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
    const data = JSON.parse(jsonStr);

    const cols = (data.table.cols || []).map(c => (c.label || c.id || '').trim().toLowerCase());
    const rows = data.table.rows || [];

    const parsed = rows.map(r => {
      const obj = {};
      (r.c || []).forEach((cell, cIdx) => {
        const key = cols[cIdx] || `col_${cIdx}`;
        obj[key] = cell ? (cell.v !== null && cell.v !== undefined ? cell.v : cell.f) : '';
      });

      const name = String(obj.name || obj.vehiculo || obj.modelo || '').trim();
      if (!name) return null;

      const id = String(obj.id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-')).trim();
      const type = String(obj.type || obj.tipo || 'BEV').trim().toUpperCase() === 'PHEV' ? 'PHEV' : 'BEV';
      const cap = parseNum(obj.cap || obj.bateria || obj.kwh) || 0;
      const maxAcKw = parseNum(obj.maxackw || obj.ac) || 6.6;
      const maxBattKw = parseNum(obj.maxbattkw || obj.bat) || maxAcKw;
      const plugInVal = obj.plugin;
      const isPlugIn = plugInVal === '' || plugInVal === undefined || plugInVal === true || String(plugInVal).toUpperCase() === 'TRUE';
      if (!isPlugIn) return null;

      const notes = String(obj.notes || obj.observacion || '').trim();
      const imageUrl = String(
        obj.imageurl || obj.image_url || obj.imagen || obj.img || obj.foto || obj.url || ''
      ).trim();
      const autonomy = resolveAutonomy({ ...obj, id, name, type, cap, notes });
      const chargeCycles = resolveChargeCycles({ ...obj, id, name, type, cap, notes });

      return { id, name, type, cap, autonomy, maxAcKw, maxBattKw, chargeCycles, notes, imageUrl };
    }).filter(Boolean);

    if (parsed.length > 0) {
      vehicles = sortVehiclesAlphabetically(parsed);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), vehicles }));
      const nowStr = new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
      elSyncStatus.textContent = `Fuente: sincronizado en vivo con Google Sheets (${vehicles.length} vehículos • ${nowStr})`;
    } else {
      throw new Error('Sin filas válidas');
    }
  } catch (err) {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      try {
        const cached = JSON.parse(cachedRaw);
        if (Array.isArray(cached.vehicles) && cached.vehicles.length) {
          vehicles = sortVehiclesAlphabetically(cached.vehicles);
          elSyncStatus.textContent = `Fuente: caché local (${vehicles.length} vehículos)`;
        }
      } catch (_) {}
    }
    if (!vehicles.length) {
      vehicles = sortVehiclesAlphabetically(FALLBACK_VEHICLES);
      elSyncStatus.textContent = `Fuente: respaldo local integrado (${vehicles.length} vehículos)`;
    }
  }

  populateVehicleSelect();
  calculate();
  renderCatalog();
  await syncDudasFromGoogleSheets(force);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeSearchText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function extractDudaOrderNumber(item, fallbackIndex = 0) {
  const idStr = String(item && item.id ? item.id : '');
  const match = idStr.match(/(\d+)/);
  if (match) return parseInt(match[1], 10);
  return fallbackIndex + 1;
}

function sortDudasDescending(list) {
  return list
    .map((item, idx) => ({ item, order: extractDudaOrderNumber(item, idx), idx }))
    .sort((a, b) => (b.order - a.order) || (b.idx - a.idx))
    .map(entry => entry.item);
}

function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\n') {
        row.push(cell.replace(/\r$/, ''));
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.replace(/\r$/, ''));
    rows.push(row);
  }
  return rows;
}

function renderDudas() {
  if (!elDudasList) return;
  const rawQuery = (elDudasSearchInput ? elDudasSearchInput.value : '').trim();
  const normQuery = normalizeSearchText(rawQuery);
  const terms = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];

  // Siempre ordenadas de mayor a menor (ej: duda-6, duda-5, duda-4...)
  const orderedDudas = sortDudasDescending(dudas);

  let itemsToShow = [];
  if (!terms.length) {
    // Sin búsqueda: mostrar siempre las 5 últimas de mayor a menor
    itemsToShow = orderedDudas.slice(0, 5);
  } else {
    // Con búsqueda: buscar en TODA la base las coincidencias en el título (también de mayor a menor)
    itemsToShow = orderedDudas.filter(item => {
      const normTitle = normalizeSearchText(item.pregunta);
      return terms.every(word => normTitle.includes(word));
    });
  }

  if (elDudasCountLabel) {
    if (!terms.length) {
      elDudasCountLabel.textContent = `Mostrando las ${itemsToShow.length} últimas de ${orderedDudas.length} consultas (ordenadas de mayor a menor)`;
    } else {
      elDudasCountLabel.textContent = `Resultados para "${rawQuery}": ${itemsToShow.length} coincidencia${itemsToShow.length === 1 ? '' : 's'} en títulos (de ${orderedDudas.length} totales)`;
    }
  }

  if (!itemsToShow.length) {
    elDudasList.innerHTML = `<p class="muted-label">No se encontraron títulos que coincidan con "${escapeHtml(rawQuery)}".</p>`;
    return;
  }

  elDudasList.innerHTML = itemsToShow.map(item => `
    <details class="duda-box">
      <summary class="duda-box-title">
        <span class="duda-title-text">${escapeHtml(item.pregunta)}</span>
        <span class="duda-chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
      </summary>
      <div class="duda-box-body">${escapeHtml(item.respuesta)}</div>
    </details>
  `).join('');
}

async function syncDudasFromGoogleSheets(force = false) {
  let parsed = [];

  // 1) Intentar lectura vía GViz JSON (con cache-buster en vivo)
  try {
    const url = `${DUDAS_GVIZ_URL}&_cb=${Date.now()}`;
    const res = await fetch(url, { cache: 'no-store' });
    const text = await res.text();
    const jsonStr = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
    const data = JSON.parse(jsonStr);

    const cols = (data.table.cols || []).map(c => (c.label || c.id || '').trim().toLowerCase());
    const rows = data.table.rows || [];

    parsed = rows.map((r, idx) => {
      const cells = r.c || [];
      const obj = {};
      cells.forEach((cell, cIdx) => {
        const key = cols[cIdx] || `col_${cIdx}`;
        obj[key] = cell ? (cell.v !== null && cell.v !== undefined ? cell.v : cell.f) : '';
      });

      const id = String(obj.id || (cells[0] && cells[0].v) || `duda-${idx + 1}`).trim();
      const pregunta = String(obj.pregunta || obj.question || obj.titulo || (cells[1] && cells[1].v) || '').trim();
      const respuesta = String(obj.respuesta || obj.answer || obj.detalle || (cells[2] && cells[2].v) || '').trim();
      if (!pregunta || !respuesta) return null;
      if (pregunta.toLowerCase() === 'pregunta' && respuesta.toLowerCase() === 'respuesta') return null;
      return { id, pregunta, respuesta };
    }).filter(Boolean);
  } catch (_) {}

  // 2) Respaldo directo vía CSV público de la pestaña "Dudas" (evita problemas si GViz no detecta encabezados)
  if (!parsed.length) {
    try {
      const csvRes = await fetch(`${DUDAS_CSV_URL}&_cb=${Date.now()}`, { cache: 'no-store' });
      const csvText = await csvRes.text();
      const rows = parseCsvRows(csvText);
      parsed = rows.map((cols, idx) => {
        const id = String(cols[0] || `duda-${idx + 1}`).trim();
        const pregunta = String(cols[1] || '').trim();
        const respuesta = String(cols[2] || '').trim();
        if (!pregunta || !respuesta) return null;
        if (pregunta.toLowerCase() === 'pregunta' && respuesta.toLowerCase() === 'respuesta') return null;
        return { id, pregunta, respuesta };
      }).filter(Boolean);
    } catch (_) {}
  }

  if (parsed.length > 0) {
    dudas = sortDudasDescending(parsed);
    localStorage.setItem(DUDAS_CACHE_KEY, JSON.stringify({ ts: Date.now(), dudas }));
  } else {
    const cachedRaw = localStorage.getItem(DUDAS_CACHE_KEY);
    if (cachedRaw) {
      try {
        const cached = JSON.parse(cachedRaw);
        if (Array.isArray(cached.dudas) && cached.dudas.length) {
          dudas = sortDudasDescending(cached.dudas);
        }
      } catch (__) {}
    }
    if (!dudas.length) {
      dudas = sortDudasDescending(FALLBACK_DUDAS);
    }
  }

  renderDudas();
}

// Contador 100% GLOBAL (compartido por todos los visitantes)
function parseVisitNumber(val) {
  if (typeof val === 'number' && Number.isFinite(val)) return Math.round(val);
  if (typeof val === 'string') {
    const cleaned = val.replace(/[^0-9-]/g, '');
    const n = parseInt(cleaned, 10);
    if (!Number.isNaN(n)) return n;
  }
  return null;
}

function extractGlobalCountFromPayload(data) {
  if (typeof data === 'number' || typeof data === 'string') {
    return parseVisitNumber(data);
  }
  if (!data || typeof data !== 'object') return null;
  const candidates = [
    data.visitas,
    data.count,
    data.total,
    data.value,
    data.visits,
    data.hits,
    data.data && data.data.visitas,
    data.data && data.data.count,
    data.data && data.data.total,
    data.data && data.data.value,
    data.data && data.data.visits,
    data.data && data.data.hits
  ];
  for (const c of candidates) {
    const num = parseVisitNumber(c);
    if (num !== null) return num;
  }
  return null;
}

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { cache: 'no-store', signal: controller.signal });
    if (!resp.ok) return null;
    const text = await resp.text();
    try {
      return JSON.parse(text);
    } catch (_) {
      return text;
    }
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function fetchJsonpWithTimeout(baseUrl, timeoutMs = 5000) {
  return new Promise((resolve) => {
    const cbName = `eveaCounterCb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const sep = baseUrl.includes('?') ? '&' : '?';
    const script = document.createElement('script');
    let settled = false;

    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      try { delete window[cbName]; } catch (_) { window[cbName] = undefined; }
    };

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        cleanup();
        resolve(null);
      }
    }, timeoutMs);

    window[cbName] = (payload) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        cleanup();
        resolve(payload);
      }
    };

    script.src = `${baseUrl}${sep}callback=${encodeURIComponent(cbName)}`;
    script.async = true;
    script.onerror = () => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        cleanup();
        resolve(null);
      }
    };
    document.head.appendChild(script);
  });
}

async function initVisitCounter() {
  const elCount = document.getElementById('visitCount');
  if (!elCount) return;

  const hasCustomDriveUrl =
    DRIVE_COUNTER_API_URL &&
    !DRIVE_COUNTER_API_URL.includes('TU_ID_DE_IMPLEMENTACION') &&
    !DRIVE_COUNTER_API_URL.includes('AKfycbx_EVEA_CONTADOR_GLOBAL_V60');

  if (hasCustomDriveUrl) {
    const query = `clave=${encodeURIComponent(COUNTER_KEY)}&action=hit&ref=${encodeURIComponent(document.referrer || '')}&ua=${encodeURIComponent(navigator.userAgent || '')}&_cb=${Date.now()}`;
    const sep = DRIVE_COUNTER_API_URL.includes('?') ? '&' : '?';
    const url = `${DRIVE_COUNTER_API_URL}${sep}${query}`;

    let payload = await fetchJsonWithTimeout(url);
    let totalGlobal = extractGlobalCountFromPayload(payload);

    if (totalGlobal === null) {
      payload = await fetchJsonpWithTimeout(url);
      totalGlobal = extractGlobalCountFromPayload(payload);
    }

    if (totalGlobal !== null) {
      elCount.textContent = totalGlobal.toLocaleString('es-AR');
      return;
    }
  }

  const ns = encodeURIComponent(window.location.hostname || 'faby103.github.io');
  const key = encodeURIComponent(COUNTER_KEY);

  const hitUrl = `https://hits.sh/${ns}/${key}.json?_cb=${Date.now()}`;
  const hitPayload = await fetchJsonWithTimeout(hitUrl);
  const hitCount = extractGlobalCountFromPayload(hitPayload);
  if (hitCount !== null) {
    elCount.textContent = hitCount.toLocaleString('es-AR');
    return;
  }

  const counterApiUrl = `https://api.counterapi.dev/v1/${ns}/${key}/up?_cb=${Date.now()}`;
  const caPayload = await fetchJsonWithTimeout(counterApiUrl);
  const caCount = extractGlobalCountFromPayload(caPayload);
  if (caCount !== null) {
    elCount.textContent = caCount.toLocaleString('es-AR');
    return;
  }

  elCount.textContent = '0';
}

applyTheme(localStorage.getItem(THEME_KEY) || 'dark');
elThemeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

elPromoToggle.addEventListener('click', () => {
  const isPaused = elPromoCard.classList.toggle('paused');
  elPromoToggle.innerHTML = isPaused
    ? `${ICONS.play}<span>Reanudar</span>`
    : `${ICONS.pause}<span>Pausar</span>`;
});

renderFlyers();

[elVehicleSelect, elSocStart, elSocEnd, elKwhPrice, elAmpsSelect].forEach(el => {
  el.addEventListener('input', calculate);
  el.addEventListener('change', calculate);
});

elSearchInput.addEventListener('input', renderCatalog);

if (elDudasSearchInput) {
  elDudasSearchInput.addEventListener('input', renderDudas);
}

if (elDudasJumpBtn) {
  elDudasJumpBtn.addEventListener('click', (e) => {
    const target = document.getElementById('dudasSection');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderCatalog();
  });
});

document.getElementById('syncBtn').addEventListener('click', () => syncFromGoogleSheets(true));

vehicles = sortVehiclesAlphabetically(FALLBACK_VEHICLES);
dudas = sortDudasDescending(FALLBACK_DUDAS);
populateVehicleSelect();
calculate();
renderCatalog();
renderDudas();
syncFromGoogleSheets(false);
initVisitCounter();

function selectVehicleFromCatalog(vehicleId) {
  if (!vehicleId || !elVehicleSelect) return;
  const exists = Array.from(elVehicleSelect.options).some(opt => opt.value === vehicleId);
  if (!exists) return;
  elVehicleSelect.value = vehicleId;
  calculate();
  const calcSection = document.querySelector('.calc-card');
  if (calcSection) {
    calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

elCatalogCards.addEventListener('click', (e) => {
  const card = e.target.closest('[data-vehicle-id]');
  if (!card) return;
  selectVehicleFromCatalog(card.getAttribute('data-vehicle-id'));
});

elCatalogBody.addEventListener('click', (e) => {
  const row = e.target.closest('[data-vehicle-id]');
  if (!row) return;
  selectVehicleFromCatalog(row.getAttribute('data-vehicle-id'));
});
