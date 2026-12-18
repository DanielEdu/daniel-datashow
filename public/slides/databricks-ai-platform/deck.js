/* Data + AI Platform · IA en Databricks — motor del deck
   v1.2 · creado 15-dic-2026
   Motor copiado de «Data Engineer Associate · guía de repaso» v1.0 (que viene de «Databricks para negocio» v1.2).
   MODAL: popups de la pila tecnológica (slide del stack), con íconos oficiales de assets/icons/. IND queda del motor original sin uso. */

const C = { lava: '#FF3621', lava2: '#FF8A73', navy: '#1B3139', navy2: '#0B2026', blue: '#2272B4', blue2: '#4C9BE8',
  green: '#00A972', green2: '#3CCB97', yellow: '#FFAB00', oat: '#F9F7F4', oat2: '#EEEDE9', oat3: '#E3E0D8', white: '#FFFFFF', violet: '#6B5FD6' };

/* ------------------------------------------------------------------ */
/* Personajes flat (estilo ilustración Google: sin rostro, formas planas) */
/* ------------------------------------------------------------------ */
const SKIN = ['#F2C3A0', '#D69A6E', '#8D5A3B', '#E8B48F'];
function person(o = {}) {
  const skin = SKIN[+o.skin || 0] || o.skin;
  const hair = o.hair || '#2B2523';
  const shirt = o.shirt || C.blue;
  const pants = o.pants || C.navy;
  const st = o.style || 'short';
  const prop = o.prop || 'stand';
  let back = '', front = '';
  if (st === 'long') {
    back = `<path d="M44 52 Q44 24 70 24 Q96 24 96 52 V100 Q86 96 84 72 H56 Q54 96 44 100Z" fill="${hair}"/>`;
    front = `<path d="M46 52 Q47 28 70 28 Q93 28 94 52 Q82 36 58 42Z" fill="${hair}"/>`;
  } else if (st === 'bun') {
    back = `<circle cx="70" cy="22" r="11" fill="${hair}"/>`;
    front = `<path d="M46 52 Q46 26 70 26 Q94 26 94 52 Q88 36 70 36 Q52 36 46 52Z" fill="${hair}"/>`;
  } else if (st === 'curly') {
    front = [[50, 38], [60, 30], [72, 27], [84, 31], [92, 40], [46, 50], [94, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${hair}"/>`).join('');
  } else if (st === 'helmet') {
    front = `<path d="M44 46 Q44 20 70 20 Q96 20 96 46Z" fill="${C.yellow}"/><rect x="38" y="42" width="64" height="9" rx="4.5" fill="#E09600"/><rect x="66" y="20" width="8" height="24" rx="3" fill="#E09600"/>`;
  } else if (st === 'bald') {
    front = `<path d="M46 56 Q45 46 49 42 Q48 52 50 58Z" fill="${hair}"/><path d="M94 56 Q95 46 91 42 Q92 52 90 58Z" fill="${hair}"/>`;
  } else if (st === 'side') {
    front = `<path d="M45 54 Q42 24 72 25 Q98 27 95 52 Q90 40 76 37 Q60 44 45 54Z" fill="${hair}"/>`;
  } else {
    front = `<path d="M46 52 Q46 26 70 26 Q94 26 94 52 Q90 38 72 38 Q54 38 46 52Z" fill="${hair}"/>`;
  }
  if (o.beard) front += `<path d="M50 60 Q52 80 70 80 Q88 80 90 60 Q86 70 70 70 Q54 70 50 60Z" fill="${hair}"/>`;
  if (o.glasses) front += `<g fill="none" stroke="${C.navy}" stroke-width="2.6"><circle cx="61" cy="54" r="7"/><circle cx="79" cy="54" r="7"/><path d="M68 54h4"/></g>`;
  const arm = (d, hx, hy) => `<path d="${d}" fill="none" stroke="${shirt}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="8.5" fill="${skin}"/>`;
  let arms = '', item = '';
  const L = arm('M44 104 L36 160', 36, 166), R = arm('M96 104 L104 160', 104, 166);
  switch (prop) {
    case 'laptop':
      arms = arm('M44 104 L52 140', 56, 142) + arm('M96 104 L88 140', 84, 142);
      item = `<rect x="34" y="122" width="72" height="48" rx="6" fill="#D5DCDF"/><rect x="34" y="166" width="72" height="6" rx="3" fill="#B8C2C6"/><circle cx="70" cy="146" r="6" fill="${o.acc || C.lava}"/>`;
      break;
    case 'tablet':
      arms = arm('M44 104 L54 136', 56, 138) + arm('M96 104 L86 136', 84, 138);
      item = `<rect x="44" y="112" width="52" height="40" rx="6" fill="${C.navy}"/><path d="M52 142 L62 132 L70 138 L86 120" fill="none" stroke="${o.acc || C.green2}" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'point':
      arms = L + arm('M96 104 L120 66', 122, 60); break;
    case 'wave':
      arms = L + arm('M96 104 L114 64', 116, 56); break;
    case 'think':
      arms = L + arm('M96 104 L102 136 L82 86', 80, 80); break;
    case 'both':
      arms = arm('M44 104 L22 70', 20, 64) + arm('M96 104 L118 70', 120, 64); break;
    case 'clip':
      arms = L + arm('M96 104 L92 140', 88, 142);
      item = `<rect x="80" y="112" width="40" height="52" rx="5" fill="${C.white}" stroke="${C.oat3}" stroke-width="2"/><rect x="92" y="108" width="16" height="8" rx="3" fill="${C.navy}"/><path d="M88 128h24M88 138h24M88 148h16" stroke="${o.acc || C.blue}" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
    default: arms = L + R;
  }
  return `<svg viewBox="0 0 140 262" xmlns="http://www.w3.org/2000/svg" class="person">
    <ellipse cx="70" cy="252" rx="44" ry="8" fill="rgba(27,49,57,.12)"/>
    ${back}
    <rect x="47" y="168" width="20" height="78" rx="9" fill="${pants}"/><rect x="73" y="168" width="20" height="78" rx="9" fill="${pants}"/>
    <ellipse cx="56" cy="247" rx="14" ry="7" fill="${C.navy2}"/><ellipse cx="85" cy="247" rx="14" ry="7" fill="${C.navy2}"/>
    <rect x="62" y="70" width="16" height="24" rx="6" fill="${skin}"/>
    <path d="M40 104 Q40 90 54 90 H86 Q100 90 100 104 V180 H40Z" fill="${shirt}"/>
    <path d="M62 90 L70 102 L78 90Z" fill="${skin}"/>
    <circle cx="70" cy="52" r="24" fill="${skin}"/>
    ${front}${arms}${item}
  </svg>`;
}

/* ------------------------------------------------------------------ */
/* Íconos de producto, dibujados desde cero (viewBox 48) */
/* ------------------------------------------------------------------ */
const ICON = {
  aibi: `<path d="M24 8a16 16 0 1 0 16 16H24z" fill="${C.lava}"/><path d="M28 4a16 16 0 0 1 16 16H28z" fill="${C.lava2}"/>`,
  apps: `<rect x="6" y="6" width="16" height="16" rx="4" fill="${C.lava}"/><rect x="26" y="6" width="16" height="16" rx="4" fill="${C.lava2}"/><rect x="6" y="26" width="16" height="16" rx="4" fill="${C.lava2}"/><rect x="26" y="26" width="16" height="16" rx="4" fill="${C.lava}"/>`,
  lakewatch: `<path d="M24 4l16 6v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" fill="${C.lava}"/><path d="M14 23c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z" fill="#fff"/><circle cx="24" cy="23" r="3.6" fill="${C.navy}"/>`,
  customerlake: `<circle cx="16" cy="14" r="6" fill="${C.lava}"/><rect x="7" y="22" width="18" height="20" rx="8" fill="${C.lava}"/><circle cx="33" cy="18" r="5" fill="${C.lava2}"/><rect x="25" y="25" width="16" height="17" rx="7" fill="${C.lava2}"/>`,
  genie: `<path d="M6 30h30c0 7-6 11-15 11S6 37 6 30z" fill="${C.lava}"/><path d="M36 30c4 0 7-3 7-6" stroke="${C.lava}" stroke-width="3.4" fill="none" stroke-linecap="round"/><rect x="18" y="41" width="8" height="4" rx="2" fill="${C.lava2}"/><path d="M22 4l2.6 7.4L32 14l-7.4 2.6L22 24l-2.6-7.4L12 14l7.4-2.6z" fill="${C.lava2}"/>`,
  genieone: `<circle cx="24" cy="24" r="18" fill="${C.lava}"/><path d="M24 12l2.4 7.6L34 22l-7.6 2.4L24 32l-2.4-7.6L14 22l7.6-2.4z" fill="#fff"/>`,
  genieagents: `<rect x="6" y="10" width="36" height="26" rx="8" fill="${C.lava}"/><circle cx="18" cy="23" r="3.4" fill="#fff"/><circle cx="30" cy="23" r="3.4" fill="#fff"/><path d="M16 36l-4 8 10-8z" fill="${C.lava}"/><rect x="21" y="3" width="6" height="8" rx="3" fill="${C.lava2}"/>`,
  geniecode: `<rect x="4" y="8" width="40" height="32" rx="8" fill="${C.lava}"/><path d="M18 18l-6 6 6 6M30 18l6 6-6 6" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  zeroops: `<circle cx="24" cy="24" r="9" fill="none" stroke="${C.lava}" stroke-width="6"/><g fill="${C.lava}">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="21" y="4" width="6" height="9" rx="2" transform="rotate(${a} 24 24)"/>`).join('')}</g><circle cx="24" cy="24" r="3" fill="${C.lava2}"/>`,
  appbuilder: `<rect x="6" y="28" width="16" height="14" rx="3" fill="${C.lava}"/><rect x="26" y="28" width="16" height="14" rx="3" fill="${C.lava2}"/><rect x="16" y="10" width="16" height="14" rx="3" fill="${C.lava}"/>`,
  agentbricks: `<rect x="8" y="8" width="30" height="8" rx="3" fill="${C.lava}"/><rect x="14" y="20" width="26" height="8" rx="3" fill="${C.lava2}"/><rect x="8" y="32" width="22" height="8" rx="3" fill="${C.lava}"/>`,
  ontology: `<g stroke="${C.lava2}" stroke-width="2.6"><path d="M24 24L10 12M24 24L38 12M24 24L10 38M24 24L38 38M24 24V6"/></g><circle cx="24" cy="24" r="7" fill="${C.lava}"/><circle cx="10" cy="12" r="4.5" fill="${C.lava}"/><circle cx="38" cy="12" r="4.5" fill="${C.lava}"/><circle cx="10" cy="38" r="4.5" fill="${C.lava2}"/><circle cx="38" cy="38" r="4.5" fill="${C.lava2}"/><circle cx="24" cy="6" r="3.5" fill="${C.lava2}"/>`,
  uc: `<circle cx="24" cy="24" r="8" fill="${C.lava}"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<circle cx="${(24 + 17 * Math.cos(a)).toFixed(1)}" cy="${(24 + 17 * Math.sin(a)).toFixed(1)}" r="3.4" fill="${i % 2 ? C.lava2 : C.lava}"/>`; }).join('')}`,
  gateway: `<path d="M8 42V20a16 16 0 0 1 32 0v22h-8V20a8 8 0 0 0-16 0v22z" fill="${C.lava}"/><circle cx="24" cy="32" r="5" fill="${C.lava2}"/><rect x="21.5" y="35" width="5" height="9" rx="2" fill="${C.lava2}"/>`,
  lakeflow: `<path d="M6 14h14l8 10h14" stroke="${C.lava}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 34h14l8-10" stroke="${C.lava2}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  lakehouse: `<path d="M6 22L24 8l18 14v6H6z" fill="${C.lava}"/><path d="M4 34c4-3 8-3 12 0s8 3 12 0 8-3 12 0 4 2 4 2v6H4z" fill="${C.lava2}"/>`,
  lakebase: `<ellipse cx="24" cy="12" rx="16" ry="6" fill="${C.lava}"/><path d="M8 12v10c0 3 7 6 16 6s16-3 16-6V12c0 3-7 6-16 6S8 15 8 12z" fill="${C.lava2}"/><path d="M8 26v10c0 3 7 6 16 6s16-3 16-6V26c0 3-7 6-16 6S8 29 8 26z" fill="${C.lava}"/>`,
  iceberg: `<path d="M8 28L20 8l6 8 4-4 10 16z" fill="${C.blue2}"/><path d="M4 28h40" stroke="${C.blue}" stroke-width="3"/><path d="M12 30l8 12 6-4 6 4 4-12z" fill="${C.blue}" opacity=".55"/>`,
  cloud: `<path d="M14 36a9 9 0 0 1-1-18 12 12 0 0 1 23 2 8 8 0 0 1-1 16z" fill="${C.blue}"/>`,
  model: `<g stroke="${C.violet}" stroke-width="2.4"><path d="M10 12L24 24 38 12M10 36L24 24 38 36M10 12V36M38 12V36"/></g>${[[10, 12], [38, 12], [10, 36], [38, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.violet}"/>`).join('')}<circle cx="24" cy="24" r="6.5" fill="${C.lava}"/>`,
  data: `<ellipse cx="24" cy="11" rx="14" ry="5" fill="${C.green}"/><path d="M10 11v26c0 3 6 5 14 5s14-2 14-5V11c0 3-6 5-14 5s-14-2-14-5z" fill="${C.green2}"/><path d="M10 24c0 3 6 5 14 5s14-2 14-5" stroke="${C.green}" stroke-width="2.4" fill="none"/>`,
  mlflow: `<circle cx="24" cy="24" r="15" fill="none" stroke="${C.blue}" stroke-width="6" stroke-dasharray="70 24"/><path d="M36 8l4 10-10-1z" fill="${C.blue}"/>`,
  search: `<circle cx="20" cy="20" r="12" fill="none" stroke="${C.lava}" stroke-width="6"/><path d="M29 29l11 11" stroke="${C.lava}" stroke-width="7" stroke-linecap="round"/>`,
  dev: `<rect x="4" y="8" width="40" height="30" rx="6" fill="${C.navy}"/><path d="M12 18l6 5-6 5M22 30h12" stroke="${C.green2}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="40" width="16" height="4" rx="2" fill="${C.navy}"/>`,
  plus: `<circle cx="24" cy="24" r="18" fill="${C.oat2}"/><path d="M24 15v18M15 24h18" stroke="${C.navy}" stroke-width="4" stroke-linecap="round"/>`,
};
ICON.db = `<ellipse cx="24" cy="11" rx="14" ry="5" fill="${C.blue}"/><path d="M10 11v26c0 3 6 5 14 5s14-2 14-5V11c0 3-6 5-14 5s-14-2-14-5z" fill="${C.blue2}"/><path d="M10 20c0 3 6 5 14 5s14-2 14-5M10 29c0 3 6 5 14 5s14-2 14-5" stroke="${C.blue}" stroke-width="2.4" fill="none"/>`;
ICON.saas = `<path d="M13 38a10 10 0 0 1-1-20 13 13 0 0 1 25 2 9 9 0 0 1-1 18z" fill="${C.blue2}"/><rect x="16" y="21" width="17" height="12" rx="2" fill="#fff"/><rect x="16" y="21" width="17" height="3.5" rx="1.5" fill="${C.blue}"/>`;
ICON.file = `<path d="M11 4h18l9 9v31H11z" fill="#D6F2E5"/><path d="M29 4v9h9z" fill="${C.green2}"/><path d="M17 22h15M17 29h15M17 36h9" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/>`;
ICON.iot = `<rect x="20" y="26" width="8" height="18" rx="2" fill="${C.navy}"/><circle cx="24" cy="22" r="4.5" fill="${C.lava}"/><path d="M15 14a13 13 0 0 1 18 0M9.5 8.5a21 21 0 0 1 29 0" stroke="${C.lava}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
ICON.media = `<rect x="5" y="8" width="38" height="32" rx="6" fill="#E6E3FA"/><circle cx="16" cy="18" r="4.5" fill="${C.yellow}"/><path d="M5 35l12-12 9 9 6-6 11 11v1a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6z" fill="${C.violet}"/>`;
ICON.platform = `<rect x="8" y="8" width="32" height="36" rx="3" fill="${C.navy}"/>${[14, 22, 30].map(y => [14, 22, 30].map(x => `<rect x="${x}" y="${y}" width="5" height="5" rx="1" fill="${C.yellow}" opacity="${(x + y) % 16 ? 1 : .45}"/>`).join('')).join('')}<rect x="20" y="37" width="8" height="7" fill="${C.oat2}"/>`;
ICON.disk = `<rect x="6" y="8" width="36" height="32" rx="6" fill="#7D8B90"/><circle cx="24" cy="24" r="11" fill="#C3BBAE"/><circle cx="24" cy="24" r="3" fill="#7D8B90"/><path d="M26 26l10 9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
ICON.hourglass = `<path d="M13 6h22M13 42h22" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M16 6c0 11 16 12 16 18s-16 7-16 18M32 6c0 11-16 12-16 18s16 7 16 18" stroke="#fff" stroke-width="3.2" fill="none"/><path d="M18 40c2-5 10-5 12 0z" fill="#fff"/>`;
ICON.bolt = `<path d="M27 3L11 27h11l-3 18 18-26H26z" fill="#fff"/>`;
ICON.mail = `<rect x="5" y="10" width="38" height="28" rx="5" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M7 13l17 13 17-13" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
ICON.dbmark = `<g transform="translate(4 4) scale(1.667)"><path d="M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308Z" fill="${C.lava}"/></g>`;
ICON.sql = `<rect x="4" y="7" width="40" height="34" rx="7" fill="${C.blue}"/><rect x="4" y="7" width="40" height="9" rx="4" fill="${C.navy}"/><circle cx="10" cy="11.5" r="2" fill="${C.lava}"/><circle cx="16" cy="11.5" r="2" fill="${C.yellow}"/><path d="M11 24h14M11 30h22M11 36h10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`;
ICON.bars = `<rect x="6" y="6" width="36" height="36" rx="8" fill="${C.navy}"/><rect x="12" y="26" width="6" height="10" rx="2" fill="${C.blue2}"/><rect x="21" y="18" width="6" height="18" rx="2" fill="${C.blue2}"/><rect x="30" y="12" width="6" height="24" rx="2" fill="${C.green2}"/>`;
ICON.check = `<circle cx="24" cy="24" r="20" fill="${C.green}"/><path d="M15 24l6 6 12-13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
ICON.wait = `<circle cx="24" cy="24" r="20" fill="${C.yellow}"/><path d="M15 24h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
ICON.swap = `<circle cx="24" cy="24" r="20" fill="${C.blue}"/><path d="M14 19h18l-5-5M34 29H16l5 5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
ICON.keep = `<circle cx="24" cy="24" r="20" fill="${C.navy}"/><path d="M24 13v14M17 22l7 7 7-7M15 34h18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
ICON.book = `<path d="M6 10c6-3 12-3 18 1v29c-6-4-12-4-18-1z" fill="${C.blue}"/><path d="M42 10c-6-3-12-3-18 1v29c6-4 12-4 18-1z" fill="${C.blue2}"/><path d="M11 17h8M11 23h8M29 17h8M29 23h8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
ICON.key = `<circle cx="16" cy="24" r="9" fill="none" stroke="${C.blue}" stroke-width="5"/><path d="M24 24h18M36 24v7M42 24v5" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`;
ICON.tree = `<g stroke="${C.blue2}" stroke-width="3" fill="none"><path d="M12 12v12h12M12 24v12h12M24 24h12"/></g><rect x="5" y="5" width="14" height="10" rx="3" fill="${C.blue}"/><rect x="22" y="19" width="14" height="10" rx="3" fill="${C.green}"/><rect x="22" y="31" width="14" height="10" rx="3" fill="${C.yellow}"/><rect x="34" y="19" width="10" height="10" rx="3" fill="${C.lava}"/>`;
ICON.eye = `<path d="M4 24c5-9 12-13 20-13s15 4 20 13c-5 9-12 13-20 13S9 33 4 24z" fill="${C.blue}"/><circle cx="24" cy="24" r="8" fill="#fff"/><circle cx="24" cy="24" r="4" fill="${C.navy}"/>`;
const icon = k => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${ICON[k] || ''}</svg>`;

/* logos oficiales (monocromos) de simple-icons vía CDN; los demás son archivos en assets/ */
const DB_MARK = 'M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308Z';
const dbmark = (fill = C.lava) => `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="${DB_MARK}" fill="${fill}"/></svg>`;
/* Logo TPT rehecho: ícono original (recortado del PNG oficial) + texto vivo; "TI" en negro */
const tptIcon = () => (document.getElementById('tpt-icon-src') || {}).src || 'assets/tpt-icon.png';
const tptLogo = dark => `<span class="tpt-logo${dark ? ' dark' : ''}"><img src="${tptIcon()}" alt=""><span class="tx"><span>TALENTO</span><span><em>PARA</em> <b>TI</b></span></span></span>`;
const dwLogo = dark => `<span style="display:inline-flex;align-items:center;gap:7px;height:38px"><img src="${(document.getElementById('dw-src') || {}).src || 'assets/datawizard-logo.png'}" alt="Data Wizard" style="height:100%"><span style="font:800 15px/1 Montserrat,sans-serif;color:${dark ? '#fff' : '#1a1f4d'}">DATA<br><span style="color:#E0A100">WIZARD</span></span></span>`;
const SI = v => `https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/${v}.svg`;

/* ------------------------------------------------------------------ */
/* Contenido de los popups del stack 2026 y de industrias */
/* ------------------------------------------------------------------ */
const P = (n, chip, d, was, logos) => ({ n, chip, d, was, logos });
/* Empresas de los ejemplos (hipotéticas): Tiendas Quipu (retail, 120 tiendas en Perú) y Banco Ceibo (banca). */
const MODAL = {
  aibi: { t: 'Dashboards AI/BI', of: 'ai-bi-dashboards', s: 'Tableros sobre los datos oficiales que además responden preguntas en lenguaje natural.', acc: C.lava, pieces: [
    P('Dashboards', 'GA', 'Se arman sobre las tablas de la empresa; también se pueden crear describiendo lo que quieres ver.'),
    P('Ask Genie', 'GA', 'Cada tablero trae un chat para preguntar lo que el gráfico no muestra.'),
    P('Métricas oficiales', 'Preview', 'Un KPI se define una sola vez y se usa igual en tableros, Genie y SQL.'),
    P('Desde Power BI o Tableau', 'Preview', 'Genie Code ayuda a convertir reportes existentes en tableros de Databricks.'),
  ], ex: 'El tablero semanal de ventas de Quipu muestra las 120 tiendas; la gerente pregunta ahí mismo "¿por qué cayó Arequipa?" y recibe la explicación.' },
  apps: { t: 'Databricks Apps', of: 'databricks-apps', s: 'Aplicaciones web a medida que viven dentro de Databricks, con la seguridad de la plataforma.', acc: C.lava, pieces: [
    P('Apps de datos e IA', 'GA', 'Formularios, portales o chats propios, hechos en Python o JavaScript, publicados con un clic.'),
    P('Inicio de sesión incluido', 'GA', 'Cada usuario entra con su cuenta de la empresa y ve solo lo que puede ver.'),
    P('Conectadas a todo', 'GA', 'Leen tablas, llaman agentes y guardan datos en Lakebase.'),
  ], ex: 'Quipu publica una app donde el jefe de tienda pide reposición; un agente sugiere cantidades y el pedido queda guardado en Lakebase.' },
  lakewatch: { t: 'Lakewatch', of: 'lakewatch', s: 'Seguridad informática con agentes: los registros de seguridad tratados como datos.', acc: C.lava, pieces: [
    P('Detecciones con IA', 'GA', 'Agentes que proponen reglas, revisan alertas y buscan amenazas nuevas.'),
    P('Formato abierto', 'GA', 'Los registros quedan en el lakehouse, a menor costo que un SIEM tradicional.'),
  ], ex: 'El equipo de seguridad de Quipu guarda un año de registros de sus 120 tiendas y un agente revisa cada alerta antes de despertar a alguien.' },
  customerlake: { t: 'CustomerLake', of: 'customerlake', s: 'Una vista única de cada cliente y campañas personalizadas hechas por agentes.', acc: C.lava, pieces: [
    P('Profile Agents', 'GA', 'Unen registros duplicados del mismo cliente en un solo perfil.'),
    P('Campaign Agents', 'GA', 'Personalizan mensajes uno a uno con modelos pequeños y económicos.'),
  ], ex: 'La misma clienta aparece tres veces (web, tienda y app). CustomerLake la une en un solo perfil y le ofrece lo que suele comprar.' },
  genie: { t: 'Genie', of: 'genie', s: 'La familia de experiencias de IA para cada persona de la empresa: preguntar, crear, programar y operar.', acc: C.lava, pieces: [
    P('Genie One', 'GA', 'El chat de la empresa, conectado a tus datos gobernados y a otras fuentes como Drive o SharePoint. En la web, en Slack, en Teams y en el celular (estos tres, en Preview o Beta).', 'antes: Databricks One'),
    P('Genie Agents', 'GA', 'Un experto en un tema, armado una vez y compartido con un equipo. Se publica en Slack o Teams.', 'antes: Genie Spaces'),
    P('Genie Code', 'GA', 'Compañero del equipo de datos: escribe, explica y arregla código y procesos.', 'antes: Databricks Assistant'),
    P('Genie ZeroOps', 'Preview', 'Vigila los procesos de fondo y propone el arreglo ya probado cuando algo falla.'),
    P('Genie App Builder', 'Private Preview', 'Crear aplicaciones describiéndolas en lenguaje natural.'),
  ], ex: 'Un jefe de tienda escribe en Teams "¿cuánto vendí ayer?"; Genie Agents responde. Si el proceso nocturno de ventas falló, ZeroOps ya dejó el arreglo listo para aprobar.' },
  agentbricks: { t: 'Agent Bricks', of: 'agent-bricks', s: 'Donde se construyen, prueban y publican los agentes que hacen tareas sobre tus datos.', acc: C.lava, pieces: [
    P('Supervisor Agent', 'GA', 'Coordina varios agentes y herramientas para resolver tareas de varios pasos.'),
    P('Document Intelligence', 'GA', 'Saca datos de facturas, formularios y PDFs escaneados.'),
    P('Agentes a medida', 'GA', 'Para el equipo técnico: agentes programados y publicados con la misma gobernanza.'),
    P('Evaluación automática', 'GA', 'Genera preguntas de prueba y compara modelos por calidad y costo (con MLflow).'),
    P('Memoria para agentes', 'Beta', 'El agente recuerda conversaciones anteriores de cada usuario.'),
    P('Knowledge Assistant', 'Legacy', 'Para agentes nuevos sobre documentos, Databricks recomienda Genie Agents.'),
  ], ex: 'El agente de reclamos de Quipu lee el reclamo, busca la política de devoluciones, revisa la compra y deja una respuesta lista para que un humano la apruebe.' },
  omnigent: { t: 'Omnigent', of: 'omnigent', s: 'Para el equipo técnico: combina y controla agentes de programación como Claude Code o Codex.', acc: C.violet, pieces: [
    P('Cambiar de agente fácil', 'Beta', 'Pasar de un agente o modelo a otro es una línea de configuración.'),
    P('Reglas fuera del prompt', 'Beta', 'Qué puede hacer el agente y cuándo pedir permiso, controlado por la plataforma.'),
    P('Open source', 'Alpha', 'El proyecto abierto también corre fuera de Databricks.'),
  ], ex: 'El equipo de datos usa un agente revisor de código. Si mañana conviene otro modelo, cambian una línea y las reglas de seguridad siguen igual.' },
  uc: { t: 'Unity Catalog', of: 'unity-catalog', s: 'Un solo lugar para gobernar datos e IA: qué existe, qué significa, de dónde viene y quién lo puede usar.', acc: C.blue, pieces: [
    P('Permisos', 'GA', 'Sobre tablas, archivos, modelos, herramientas y agentes, hasta filtrar filas o tapar columnas.'),
    P('Significado del negocio', 'Preview', 'Glosario, dominios y métricas oficiales que usan personas e IA por igual.'),
    P('Unity Ontology', 'Nuevo', 'El contexto para cualquier agente: junta lo que defines y lo que aprende del uso, y elige el dato más confiable.', 'antes: Genie Ontology'),
    P('Linaje y auditoría', 'GA', 'De dónde viene cada dato, quién lo usó y qué se rompe si algo cambia.'),
    P('Calidad de datos', 'GA', 'Avisa si una tabla llegó tarde, vacía o con valores raros.'),
    P('OpenSharing', 'GA', 'Compartir datos, modelos y skills con otras empresas sin copiarlos.', 'antes: Delta Sharing'),
    P('Open source', 'GA', 'Unity Catalog es abierto (Linux Foundation): sin amarre a un proveedor.'),
  ], ex: 'El analista de marketing de Quipu ve la tabla de clientes con el DNI tapado; riesgo la ve completa. Los agentes heredan exactamente esos mismos permisos.' },
  gateway: { t: 'Unity AI Gateway', of: 'unity-ai-gateway', s: 'La puerta única por donde pasa todo el uso de IA: modelos, agentes y herramientas.', acc: C.blue, pieces: [
    P('Una sola entrada', 'GA', 'Modelos internos y externos detrás de una misma puerta, con ruteo por costo o disponibilidad.'),
    P('Presupuestos', 'GA', 'Límites y alertas de gasto por persona, equipo o proyecto.'),
    P('Reglas y filtros', 'GA', 'Bloquea datos personales o contenido no permitido antes de que salga.'),
    P('Registro de herramientas (MCP)', 'GA', 'Qué herramientas puede usar cada agente, aprobadas y auditadas.'),
  ], ex: 'Si el chatbot de RR. HH. intenta mandar datos personales a un modelo externo, la regla lo bloquea; si el equipo se acerca a su presupuesto, recibe una alerta.', foot: 'En la documentación oficial aparece como “Unity Gateway”.' },
  lakeflow: { t: 'Lakeflow', of: 'lakeflow', s: 'Trae los datos de cada sistema, los limpia y los mantiene al día, de forma automática.', acc: C.blue, pieces: [
    P('Lakeflow Connect', 'GA', 'Conectores listos para ERPs, CRMs y bases de datos: SAP, Salesforce, SQL Server, Oracle…'),
    P('Pipelines', 'GA', 'Describes cómo debe quedar el dato y la plataforma se encarga del resto.', 'antes: Delta Live Tables'),
    P('Lakeflow Jobs', 'GA', 'Programa y encadena todo el proceso, con avisos si algo falla.', 'antes: Workflows'),
    P('Designer', 'GA', 'Arma flujos de datos de forma visual, sin código.'),
  ], ex: 'Cada noche Lakeflow trae las ventas de los 120 puntos de venta de Quipu, las limpia y deja la tabla lista antes de que abra la primera tienda.' },
  lakehouse: { t: 'Lakehouse', of: 'lakehouse', s: 'El almacén donde viven todos los datos de la empresa, ordenados y listos para consultar.', acc: C.blue, pieces: [
    P('Databricks SQL', 'GA', 'El motor de consultas: rápido, sin servidores que administrar y compatible con Power BI o Excel.'),
    P('Todo tipo de dato', 'GA', 'Tablas, archivos, documentos, imágenes y eventos en tiempo real, en el mismo lugar.'),
    P('Mantenimiento automático', 'GA', 'La plataforma ordena y optimiza las tablas según cómo se usan.'),
    P('LakeBridge', 'GA', 'Ayuda a migrar desde un data warehouse anterior.'),
  ], ex: 'Ventas, inventario, reclamos y manuales de Quipu están en el mismo lakehouse: Genie y los agentes consultan una sola fuente de verdad.' },
  lakebase: { t: 'Lakebase', of: 'lakebase', s: 'Una base de datos Postgres dentro de Databricks para apps y agentes que necesitan responder al instante.', acc: C.blue, pieces: [
    P('Postgres administrado', 'GA', 'Crece y se apaga solo según el uso.'),
    P('Copias al instante', 'GA', 'Una copia de la base en menos de un segundo, para pruebas o para cada agente.'),
    P('Datos del lakehouse en la app', 'GA', 'Las tablas analíticas se publican en Postgres para servirlas rápido.'),
    P('Búsqueda dentro de Postgres', 'Beta', 'Lakebase Search: buscar por significado y por texto en una sola consulta.'),
  ], ex: 'La app de Quipu consulta los puntos de una clienta en milisegundos desde Lakebase; el mismo dato llega al lakehouse para analítica.' },
  infra: { t: 'Open Infrastructure', of: 'delta-lake', s: 'Formatos abiertos, cualquier nube, cualquier modelo: tus datos siguen siendo tuyos.', acc: C.green, pieces: [
    P('Delta Lake', 'GA', 'Formato abierto de tablas creado por Databricks y donado a la Linux Foundation.', null, '<img src="assets/icons/delta-lake.svg" style="height:40px">'),
    P('Apache Iceberg', 'GA', 'El otro gran formato abierto; Databricks lee y escribe ambos.', null, '<img src="assets/icons/apache-iceberg.svg" style="height:30px">'),
    P('Cualquier nube', 'GA', 'AWS, Microsoft Azure y Google Cloud, con la misma experiencia.'),
    P('Cualquier modelo', 'GA', 'Anthropic, OpenAI, Google, Meta, modelos abiertos o los tuyos.', null, '<span class="si" style="--src:url(assets/vendor/anthropic.svg);--s:30px;--c:#191919"></span><span class="si" style="--src:url(assets/vendor/openai.svg);--s:30px;--c:#000"></span><span class="si" style="--src:url(assets/vendor/googlegemini.svg);--s:30px;--c:#4285F4"></span><span class="si" style="--src:url(assets/vendor/meta.svg);--s:30px;--c:#0467DF"></span>'),
  ], ex: 'Los datos de Quipu quedan en archivos abiertos dentro de su propia cuenta de nube: si mañana quiere leerlos con otra herramienta, puede.' },
  aistack: { t: 'Servicios de IA por dentro', of: 'model-serving', s: 'Las piezas que usan Genie y los agentes cuando responden.', acc: C.navy, pieces: [
    P('Model Serving', 'GA', 'Donde viven los modelos: los listos para usar (pago por uso), los externos y los propios.'),
    P('AI Search', 'GA', 'El buscador de documentos: encuentra el párrafo correcto aunque uses otras palabras.', 'antes: Vector Search'),
    P('AI Functions', 'GA', 'IA aplicada a miles de filas de una vez: clasificar, resumir, extraer.'),
    P('MLflow', 'GA', 'Registra cada respuesta de un agente y mide su calidad. Open source.'),
  ], ex: 'Cuando el agente de reclamos responde, AI Search encontró la política, Model Serving puso el modelo y MLflow guardó la traza para revisarla después.' },
};

const IND = {
  banca: { t: 'Banca y fintech', s: 'Decidir rápido, con menos fraude y con cada número trazable.', pieces: [
    P('Fraude', '', 'Calificar cada transacción en milisegundos y frenar solo las sospechosas, sin molestar al resto de clientes.'),
    P('Riesgo de crédito', '', 'Aprobar más y mejor usando más señales (pagos, uso digital, buró), con modelos versionados para el regulador.'),
    P('Atención con agentes', '', 'Un agente responde sobre productos y movimientos, con los permisos de cada cliente.'),
    P('Reportes regulatorios', '', 'Mostrar de dónde salió cada cifra del reporte, de punta a punta.'),
  ], ex: 'Impacto en negocio: menos pérdidas por fraude y menos llamadas de clientes con la tarjeta bloqueada por error.' },
  seguros: { t: 'Seguros', s: 'Tarifas más justas y siniestros que se resuelven en días, no semanas.', pieces: [
    P('Tarifas por perfil', '', 'Precio según el riesgo real de cada asegurado, con datos internos y externos.'),
    P('Siniestros', '', 'Leer peritajes, fotos y facturas automáticamente y prellenar el expediente.'),
    P('Fraude', '', 'Encontrar redes de asegurados, talleres y proveedores que se repiten en reclamos sospechosos.'),
  ], ex: 'Impacto en negocio: el cliente sube las fotos del choque y solo los casos raros pasan a revisión humana.' },
  mineria: { t: 'Minería', s: 'Más producción con menos paradas no planificadas.', pieces: [
    P('Mantenimiento predictivo', '', 'Anticipar la falla de un camión o un molino días antes, con datos de sensores.'),
    P('Control de operación', '', 'Producción, consumo de agua y energía en un tablero casi en tiempo real.'),
    P('Seguridad', '', 'Alertas de fatiga y de ingreso a zonas de riesgo.'),
    P('Manuales al alcance', '', 'Un agente responde dudas del turno de mantenimiento citando el procedimiento.'),
  ], ex: 'Impacto en negocio: la parada se programa en el mantenimiento planificado en lugar de detener la operación.' },
  energia: { t: 'Energía y utilities', s: 'Equilibrar demanda, red y renovables.', pieces: [
    P('Pronóstico de demanda', '', 'Por hora y zona, con clima, calendario y consumo histórico.'),
    P('Pérdidas en la red', '', 'Detectar consumos anómalos y anticipar cortes con datos de medidores.'),
    P('Renovables', '', 'Prever cuánta energía solar o eólica habrá para planificar.'),
  ], ex: 'Impacto en negocio: ante una ola de calor, el operador redistribuye carga antes del corte, no después.' },
  oilgas: { t: 'Petróleo y gas', s: 'Activos críticos, operación segura y reporte ambiental confiable.', pieces: [
    P('Integridad de activos', '', 'Oleoductos, bombas y pozos monitoreados para actuar antes de una falla.'),
    P('Producción', '', 'Cruzar datos de campo y de mercado para decidir dónde invertir.'),
    P('Documentos técnicos', '', 'Preguntar a normas y reportes de ingeniería y recibir la cláusula exacta.'),
    P('Emisiones', '', 'Medir y reportar la huella de carbono con trazabilidad.'),
  ], ex: 'Impacto en negocio: un ingeniero obtiene en segundos la norma y la última inspección de una válvula.' },
  retail: { t: 'Retail y consumo', s: 'El producto correcto, en la tienda correcta, al precio correcto.', pieces: [
    P('Reposición', '', 'Pronóstico por producto y tienda para evitar quiebres de stock y mermas.'),
    P('Cliente 360', '', 'Reconocer al mismo cliente en la web, la app y la tienda para ofrecerle lo que sí compra.'),
    P('Promociones', '', 'Medir si una promoción vendió más o solo adelantó compras.'),
  ], ex: 'Impacto en negocio: en Tiendas Quipu, el producto que se agotaba cada viernes llega el jueves a las tiendas correctas.' },
  salud: { t: 'Salud y farma', s: 'Mejor atención con datos clínicos protegidos.', pieces: [
    P('Historia clínica unificada', '', 'Laboratorio, imágenes y atenciones en un solo lugar, con acceso controlado.'),
    P('Operación', '', 'Prever ocupación de camas y tiempos de espera.'),
    P('Investigación', '', 'Analizar ensayos y documentos científicos con datos anonimizados.'),
  ], ex: 'Impacto en negocio: el hospital reprograma cirugías electivas antes de que la UCI se sature.' },
  telecom: { t: 'Telecomunicaciones', s: 'Clientes que se quedan y redes que avisan antes de fallar.', pieces: [
    P('Fuga de clientes', '', 'Detectar quién está por irse y actuar antes de que llame a dar de baja.'),
    P('Calidad de red', '', 'Analizar millones de eventos de red en tiempo real.'),
    P('Soporte con agentes', '', 'Diagnosticar la falla del cliente con datos de la red en vivo.'),
  ], ex: 'Impacto en negocio: un cliente con tres caídas de señal en la semana recibe una compensación antes de quejarse.' },
};

/* ------------------------------------------------------------------ */
/* Escenas flat para las tarjetas de industria (viewBox 360×170) */
/* ------------------------------------------------------------------ */
const SCENE = {
  banca: `<rect width="360" height="170" fill="#E9F1F9"/><circle cx="300" cy="40" r="22" fill="${C.yellow}" opacity=".9"/><rect x="0" y="140" width="360" height="30" fill="#D3E2EF"/>
    <path d="M110 64 L180 30 L250 64Z" fill="${C.navy}"/><rect x="116" y="64" width="128" height="10" fill="${C.blue}"/>
    ${[126, 154, 182, 210].map(x => `<rect x="${x}" y="78" width="14" height="52" rx="3" fill="#fff"/>`).join('')}<rect x="110" y="130" width="140" height="12" rx="3" fill="${C.navy}"/>
    <g class="loop float"><circle cx="66" cy="96" r="20" fill="${C.yellow}"/><text x="66" y="104" font-size="22" font-weight="800" text-anchor="middle" fill="#8A5B00">$</text></g>
    <g class="loop float2"><rect x="270" y="88" width="58" height="38" rx="6" fill="${C.lava}"/><rect x="270" y="96" width="58" height="8" fill="${C.navy}"/></g>`,
  seguros: `<rect width="360" height="170" fill="#EAF6F0"/><rect x="0" y="140" width="360" height="30" fill="#CFEADC"/>
    <g class="loop wiggle"><path d="M110 80 Q180 10 250 80 Q232 70 215 80 Q197 70 180 80 Q162 70 145 80 Q128 70 110 80Z" fill="${C.green}"/><rect x="178" y="78" width="4" height="50" fill="${C.navy}"/></g>
    <path d="M150 104 L180 84 L210 104 V140 H150Z" fill="#fff"/><rect x="172" y="116" width="16" height="24" fill="${C.blue}"/>
    ${[40, 80, 290, 320].map((x, i) => `<rect class="loop blink" style="animation-delay:${i * .3}s" x="${x}" y="${30 + i * 8}" width="3" height="16" rx="1.5" fill="${C.blue}" opacity=".5"/>`).join('')}`,
  mineria: `<rect width="360" height="170" fill="#F6EEE4"/><path d="M0 140 L90 50 L150 100 L220 30 L360 140Z" fill="#CDB8A0"/><path d="M190 60 L220 30 L250 60 L235 55 L220 62 L205 56Z" fill="#fff"/>
    <rect x="0" y="136" width="360" height="34" fill="#B89C80"/>
    <g class="loop" style="animation:truck 6s linear infinite"><rect x="20" y="104" width="70" height="26" rx="4" fill="${C.yellow}"/><path d="M90 108 h22 l10 12 v10 h-32z" fill="#E09600"/><circle cx="38" cy="134" r="9" fill="${C.navy}"/><circle cx="104" cy="134" r="9" fill="${C.navy}"/><path d="M24 104 L40 90 H84 L90 104Z" fill="#8D6E52"/></g>`,
  energia: `<rect width="360" height="170" fill="#E8F3F8"/><rect x="0" y="140" width="360" height="30" fill="#CDE5D6"/>
    ${[[90, 150], [180, 130], [270, 150]].map(([x, h], i) => `<rect x="${x - 3}" y="${140 - h + 40}" width="6" height="${h - 40}" fill="#fff"/><g class="loop spin" style="transform-origin:${x}px ${180 - h}px;animation-duration:${4 + i}s"><path d="M${x} ${180 - h} l-4 -44 h8z M${x} ${180 - h} l40 18 -4 7z M${x} ${180 - h} l-36 26 -4 -7z" fill="#fff" stroke="${C.blue}" stroke-width="1.5"/></g><circle cx="${x}" cy="${180 - h}" r="5" fill="${C.blue}"/>`).join('')}
    <g transform="translate(20 116)"><rect width="46" height="24" rx="3" fill="${C.blue}" transform="skewX(-20)"/><path d="M8 0 v24 M23 0 v24 M-4 12 h50" stroke="#9CC6EA" stroke-width="2" transform="skewX(-20)"/></g>
    <circle class="loop glow" cx="320" cy="34" r="18" fill="${C.yellow}"/>`,
  oilgas: `<rect width="360" height="170" fill="#F3F0EA"/><rect x="0" y="140" width="360" height="30" fill="#DCD3C2"/><circle cx="60" cy="40" r="20" fill="${C.lava}" opacity=".8"/>
    <path d="M170 140 L190 70 L210 140" fill="none" stroke="${C.navy}" stroke-width="8"/><rect x="150" y="128" width="80" height="12" fill="${C.navy}"/>
    <g class="loop" style="transform-origin:190px 70px;animation:pump 2.4s ease-in-out infinite"><rect x="120" y="62" width="140" height="14" rx="6" fill="${C.lava}"/><path d="M120 62 q-16 6 -16 22 h18z" fill="${C.navy}"/><path d="M114 84 V128" stroke="${C.navy}" stroke-width="3"/></g>
    <rect x="270" y="96" width="50" height="44" rx="4" fill="${C.oat3}"/><rect x="278" y="84" width="34" height="14" rx="7" fill="#C9BFAF"/>`,
  retail: `<rect width="360" height="170" fill="#FBEFEA"/><rect x="0" y="140" width="360" height="30" fill="#EED7CC"/>
    <rect x="100" y="56" width="160" height="84" fill="#fff"/><path d="M92 56 h176 l-10 -24 h-156z" fill="${C.lava}"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${100 + i * 23} 56 a11.5 11.5 0 0 0 23 0" fill="${i % 2 ? C.lava : '#fff'}"/>`).join('')}
    <rect x="118" y="86" width="50" height="54" fill="${C.blue}" opacity=".85"/><rect x="186" y="86" width="56" height="34" rx="3" fill="${C.oat2}"/>
    <g class="loop" style="animation:cart 5s ease-in-out infinite"><path d="M20 104 h10 l8 26 h36 l8 -20 h-48" fill="none" stroke="${C.navy}" stroke-width="4" stroke-linejoin="round"/><rect x="40" y="96" width="14" height="14" rx="2" fill="${C.green}"/><rect x="56" y="100" width="12" height="10" rx="2" fill="${C.yellow}"/><circle cx="44" cy="136" r="5" fill="${C.navy}"/><circle cx="70" cy="136" r="5" fill="${C.navy}"/></g>`,
  salud: `<rect width="360" height="170" fill="#EAF4F7"/><rect x="0" y="140" width="360" height="30" fill="#D0E6EC"/>
    <rect x="110" y="44" width="140" height="96" fill="#fff"/><rect x="110" y="44" width="140" height="14" fill="${C.blue}"/>
    <path d="M172 72 h16 v14 h14 v16 h-14 v14 h-16 v-14 h-14 v-16 h14z" fill="${C.lava}"/>${[0, 1, 2, 3].map(i => `<rect x="${122 + i * 32}" y="124" width="20" height="16" fill="${C.blue}" opacity=".3"/>`).join('')}
    <path class="a" data-fx="draw" pathLength="1" style="--d:.2s" d="M10 110 h40 l10 -24 l12 44 l10 -30 h50" fill="none" stroke="${C.green}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="loop bob"><path d="M300 70 c-14 -18 -38 0 0 28 c38 -28 14 -46 0 -28z" fill="${C.lava}"/></g>`,
  telecom: `<rect width="360" height="170" fill="#EEEDF9"/><rect x="0" y="140" width="360" height="30" fill="#D9D7F0"/>
    <path d="M170 140 L180 40 L190 140" fill="none" stroke="${C.navy}" stroke-width="7"/><path d="M168 100 h24 M172 76 h16" stroke="${C.navy}" stroke-width="5"/><circle cx="180" cy="40" r="7" fill="${C.lava}"/>
    ${[1, 2, 3].map(i => `<circle class="loop pulse" style="animation-delay:${i * .5}s;transform-origin:180px 40px" cx="180" cy="40" r="${18 * i}" fill="none" stroke="${C.violet}" stroke-width="3"/>`).join('')}
    <rect x="40" y="96" width="30" height="50" rx="6" fill="${C.navy}"/><rect x="44" y="102" width="22" height="34" rx="3" fill="${C.blue2}"/><rect x="290" y="90" width="40" height="50" rx="5" fill="#fff"/><rect x="296" y="98" width="28" height="18" fill="${C.green}" opacity=".7"/>`,
};

/* ------------------------------------------------------------------ */
/* Motor del deck */
/* ------------------------------------------------------------------ */
const stage = document.getElementById('stage');
const slides = [...document.querySelectorAll('.slide')];
const wipe = document.getElementById('wipe');
let cur = 0, busy = false;

function parseOpts(s) { const o = {}; (s || '').split(';').forEach(kv => { const [k, v] = kv.split(':').map(x => x && x.trim()); if (k) o[k] = v === undefined ? true : v; }); return o; }

function build() {
  document.querySelectorAll('[data-person]').forEach(el => { el.innerHTML = person(parseOpts(el.dataset.person)); });
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  document.querySelectorAll('[data-dbmark]').forEach(el => { el.innerHTML = dbmark(el.dataset.dbmark || C.lava); });
  document.querySelectorAll('[data-tpt]').forEach(el => { el.innerHTML = tptLogo(el.dataset.tpt === 'dark'); });
  document.querySelectorAll('[data-si]').forEach(el => { el.classList.add('si'); el.style.setProperty('--src', `url(${SI(el.dataset.si)})`); });
  document.querySelectorAll('[data-scene]').forEach(el => { el.innerHTML = `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice">${SCENE[el.dataset.scene]}</svg>`; });
  document.querySelectorAll('[data-modal]').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); openModal(el.dataset.modal); }));
  document.querySelectorAll('[data-ind]').forEach(el => el.addEventListener('click', () => openModal(el.dataset.ind, true)));
  slides.forEach((s, i) => {
    if (s.classList.contains('no-foot')) return;
    const f = document.createElement('div');
    f.className = 'chrome-foot';
    const dark = s.classList.contains('dark');
    f.innerHTML = `<span style="--h:38px;display:inline-flex;align-items:center;gap:16px">${tptLogo(dark)}${dwLogo(dark)}</span><span>Data + AI Platform · IA en Databricks</span><span class="num"><b>${String(i + 1).padStart(2, '0')}</b> / ${slides.length}</span>`;
    s.appendChild(f);
  });
}

function fit() {
  const k = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(-50%, -50%) scale(${k})`;
}

function activate(i) {
  slides.forEach((s, j) => s.classList.toggle('active', j === i));
  document.getElementById('progress').style.width = `${(i + 1) / slides.length * 100}%`;
  history.replaceState(null, '', `#${i + 1}`);
}

function go(i, instant) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (i === cur && !instant) return;
  closeModal();
  if (instant) { cur = i; activate(i); return; }
  if (busy) { cur = i; activate(i); return; }
  busy = true;
  const next = slides[i];
  wipe.style.setProperty('--wipe', next.dataset.wipe || (next.classList.contains('dark') ? C.navy : C.lava));
  wipe.className = 'in';
  setTimeout(() => {
    cur = i; activate(i);
    wipe.className = 'out';
    setTimeout(() => { wipe.className = ''; busy = false; }, 560);
  }, 470);
}

function replay() { const s = slides[cur]; s.classList.remove('active'); void s.offsetWidth; s.classList.add('active'); }

/* modal */
const modal = document.getElementById('modal');
function openModal(key, isInd) {
  const m = (isInd ? IND : MODAL)[key]; if (!m) return;
  const head = isInd
    ? `<div class="ico-tile" style="width:150px;height:96px;border-radius:20px;overflow:hidden" data-scene-inline>${`<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">${SCENE[key]}</svg>`}</div>`
    : `<div class="ico-tile">${m.of ? `<img src="assets/icons/${m.of}.svg" alt="">` : icon(m.ic)}</div>`;
  const chipCls = c => ({ GA: 'ga', Preview: 'pre', 'Private Preview': 'pre', Beta: 'beta', Alpha: 'beta', Nuevo: 'new', Anunciado: 'new', Legacy: '' }[c] || '');
  modal.querySelector('.box').innerHTML = `
    <div class="mhead" style="--macc:${m.acc || C.green}"><span class="band"></span>${head}
      <div><h2>${m.t}</h2><div class="lead">${m.s}</div></div><button class="close" aria-label="Cerrar">×</button></div>
    <div class="mbody${m.pieces.length > 6 ? ' dense' : ''}">${m.pieces.map((p, i) => `<div class="piece" style="animation-delay:${.08 + i * .07}s"><h4>${p.n}${p.chip ? ` <span class="chip ${chipCls(p.chip)}">${p.chip}</span>` : ''}</h4>${p.was ? `<div class="was">${p.was}</div>` : ''}<p>${p.d}</p>${p.logos ? `<div style="display:flex;gap:14px;align-items:center;margin-top:12px;flex-wrap:wrap">${p.logos}</div>` : ''}</div>`).join('')}
      <div class="example" style="animation-delay:${.15 + m.pieces.length * .07}s"><span class="tag">Ejemplo</span><p>${m.ex}</p></div>
      ${m.foot ? `<div class="mfoot">${m.foot}</div>` : ''}${isInd ? '' : '<div class="mfoot">Confirma el estado en las release notes antes de comprometer un servicio en Preview o Beta.</div>'}</div>`;
  modal.querySelector('.close').onclick = closeModal;
  modal.classList.add('open');
}
function closeModal() { modal.classList.remove('open'); }
modal.querySelector('.scrim').onclick = closeModal;

/* teclado y botones */
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); return; }
  if (modal.classList.contains('open')) return;
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(slides.length - 1);
  else if (e.key.toLowerCase() === 'r') replay();
  else if (e.key.toLowerCase() === 'f') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
});
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);

build(); fit(); addEventListener('resize', fit);
addEventListener('hashchange', () => { const n = (parseInt(location.hash.slice(1)) || 1) - 1; if (n !== cur) go(n); });
go((parseInt(location.hash.slice(1)) || 1) - 1, true);
const hint = document.getElementById('hint');
hint.classList.add('show'); setTimeout(() => hint.classList.remove('show'), 4200);
