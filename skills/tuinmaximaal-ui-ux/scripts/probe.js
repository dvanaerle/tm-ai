// House-style rules that only the rendered page can show: computed colours, sizes, tilts, shadows, boxes and
// containment. shoot.mjs runs it per variant and width; in a browser tool, inject this file and call probe().
// Scope: the visible [data-variant] section, else <main>, else <body>; the prototype frame and switcher are exempt.
// Returns { errors: [], warnings: [] }, each entry "rule: message · element".
function probe(root) {
  const scope = root || [...document.querySelectorAll('[data-variant]')].find((s) => s.offsetParent || s.getClientRects().length) || document.querySelector('main') || document.body;
  const errors = new Map();
  const warnings = new Map();
  const note = (map, rule, message, el) => {
    const key = `${rule}: ${message}`;
    const entry = map.get(key) || { count: 0, where: describe(el) };
    entry.count++;
    map.set(key, entry);
  };
  const error = (rule, message, el) => note(errors, rule, message, el);
  const warn = (rule, message, el) => note(warnings, rule, message, el);
  function describe(el) {
    if (!el) return '';
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 5).join('.') : '';
    const txt = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return `${el.tagName.toLowerCase()}${cls ? '.' + cls : ''}${txt ? ` "${txt}"` : ''}`;
  }
  // Tailwind v4's own palette (stone) computes to oklch(); a 1px canvas turns any colour into r, g, b, a
  const pixel = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const converted = new Map();
  const rgb = (value) => {
    if (/^rgba?\(/.test(value) || !value) return (value.match(/[\d.]+/g) || []).map(Number);
    if (!converted.has(value)) {
      pixel.clearRect(0, 0, 1, 1);
      pixel.fillStyle = value;
      pixel.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = pixel.getImageData(0, 0, 1, 1).data;
      converted.set(value, [r, g, b, a / 255]);
    }
    return converted.get(value);
  };
  const same = (value, hex) => {
    const [r, g, b, a = 1] = rgb(value);
    const n = parseInt(hex.slice(1), 16);
    return a > 0.98 && Math.abs(r - (n >> 16)) < 3 && Math.abs(g - ((n >> 8) & 255)) < 3 && Math.abs(b - (n & 255)) < 3;
  };
  const opaque = (value) => (rgb(value)[3] ?? 1) > 0.02 && value !== 'transparent';
  const ORANGE = '#FF8000';
  const PRIMARY = '#809700';
  const SURFACES = ['#FFFFFF', '#FFF5ED', '#F5E6D7', '#003017'];
  const COLOURED = ['#FFF5ED', '#F5E6D7', '#003017'];
  // stone-100, stone-200, stone-300, light grey, lightest grey: the fills an empty image box falls back to
  const GREYS = ['#F5F5F4', '#E7E5E4', '#D6D3D1', '#E3E3E3', '#F9FAFB'];
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const exempt = (el) => el.closest('#prototype-switcher, [data-prototype-frame]');
  // Tailwind v4 tilts with the rotate property, older CSS with transform
  const angle = (st) => {
    let deg = st.rotate && st.rotate !== 'none' ? parseFloat(st.rotate) * (/rad/.test(st.rotate) ? 180 / Math.PI : /turn/.test(st.rotate) ? 360 : 1) : 0;
    const m = (st.transform || '').match(/matrix\(([^)]+)\)/);
    if (m) { const [a, b] = m[1].split(',').map(Number); deg += (Math.atan2(b, a) * 180) / Math.PI; }
    return Math.round(deg * 10) / 10;
  };
  // The part of an element its overflow-clipping ancestors let through
  const shown = (el) => {
    let { left, right } = el.getBoundingClientRect();
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (getComputedStyle(p).overflowX === 'visible') continue;
      const r = p.getBoundingClientRect();
      left = Math.max(left, r.left);
      right = Math.min(right, r.right);
    }
    return { left, right };
  };
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const isBox = (s) => opaque(s.backgroundColor) || ['Top', 'Right', 'Bottom', 'Left'].every((side) => parseFloat(s[`border${side}Width`]) > 0);
  const padded = (s) => parseFloat(s.paddingTop) + parseFloat(s.paddingLeft) > 0;
  const outlined = (s) => ['Top', 'Right', 'Bottom', 'Left'].every((side) => parseFloat(s[`border${side}Width`]) > 0 && s[`border${side}Style`] !== 'none');
  const vw = window.innerWidth;
  const containerLeft = Math.max(0, (vw - 1314) / 2);
  const page = { h1: 0, greens: 0 };
  // A frame around a photo or video (a player's letterbox) is the media's, not a page surface
  const framesMedia = (el, r) => [...el.querySelectorAll('img, video, iframe, picture')].some((m) => { const b = m.getBoundingClientRect(); return b.width * b.height >= 0.8 * r.width * r.height; });
  const surfaceOf = (st) => (opaque(st.backgroundColor) ? st.backgroundColor : 'rgb(255, 255, 255)');

  // Each rule gets the element's context: { el, s, r, tag, action, size, bold }
  const rules = [
    function text({ el, s, tag, size }) {
      if (!ownText(el)) return;
      if (size > 28.5) error('type-size', `${size}px text; 28px (text-7) is the largest size`, el);
      if (!/articulat/i.test(s.fontFamily.split(',')[0])) error('font', `font-family ${s.fontFamily.split(',')[0]}; one family, ArticulatCF (font-body)`, el);
      if (same(s.color, ORANGE)) error('orange-text', 'orange text; orange is a chip with white text, never a text or link colour', el);
      if (/^h[3-6]$/.test(tag) && parseInt(s.fontWeight, 10) >= 900) error('heading-weight', `black weight on ${tag}; 900 is for h1 and h2`, el);
      if (tag === 'p' && size === 16 && s.fontWeight === '400' && (el.textContent || '').length > 80) warn('type-size', 'running text at 16px; new designs use 15px (text-3.75)', el);
    },
    function orange({ el, s, action, size, bold }) {
      if (!same(s.backgroundColor, ORANGE)) return;
      if (action || el.closest('button, a.button')) error('orange-action', 'an orange action; the only action colour is the primary #809700 (button-primary)', el);
      const a = angle(s) || angle(getComputedStyle(el.parentElement));
      if (a === 0 && size >= 16 && !el.closest('del, s')) warn('tilt', 'a flat orange chip; highlights, price boxes and promo labels tilt −2° (a data badge stays flat)', el);
      if (s.display === 'inline' && angle(s) !== 0) error('tilt', 'an inline highlight can\'t rotate; make it inline-block', el);
      if (ownText(el) && !bold && parseInt(s.fontWeight, 10) < 600) error('orange-chip-text', 'regular-weight text on orange fails contrast; chips carry heavy text', el);
      if (/line-through/.test(s.textDecorationLine)) error('old-price', 'the struck-through old price has no chip', el);
    },
    function tilt({ el, s }) {
      const a = angle(s);
      if (a && s.animationName === 'none' && ![-2, 90, -90, 180, -180].includes(a)) error('tilt', `rotated ${a}°; the only tilt is −2°`, el);
      if (a === -2 && !same(s.backgroundColor, ORANGE) && !el.querySelector('*') && !opaque(s.backgroundColor)) warn('tilt', '−2° on something that is not an orange chip', el);
    },
    function actions({ el, s, r, action }) {
      if (!action) return;
      if (same(s.backgroundColor, PRIMARY) && !(parseFloat(s.borderBottomWidth) >= 4 && same(s.borderBottomColor, '#6D8005'))) error('primary-button', 'primary without its 4px #6D8005 bottom border; use button-primary', el);
      if (vw <= 430 && r.width < 44 && r.height < 44 && s.display !== 'inline') warn('touch-target', `${Math.round(r.width)}×${Math.round(r.height)}px target; at least 44×44px on touch`, el);
    },
    function depth({ el, s }) {
      const blurred = s.boxShadow !== 'none' && s.boxShadow.split(/,(?![^(]*\))/).some((part) => parseFloat((part.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) || [])[2] || 0) > 0);
      if (blurred && !(el.closest('[class*="shadow-arrow"]') || /0px 4px 12px/.test(s.boxShadow))) error('shadow', 'a drop shadow; depth comes from surfaces (shadow-arrow is for floating controls only)', el);
      if ((s.backdropFilter && s.backdropFilter !== 'none') || /blur\(/.test(s.filter)) error('glass', 'blur or glass; depth comes from surfaces', el);
      if (s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') error('gradient-text', 'gradient text; emphasis is weight, size and the orange highlight', el);
      if (/gradient\(/.test(s.backgroundImage) && !/transparent|rgba\([^)]*,\s*0\)/.test(s.backgroundImage)) error('gradient', 'a decorative gradient; only the photo scrim and the read-more fade fade to transparent', el);
    },
    function borders({ el, s, tag, action }) {
      const [left, right, top] = [s.borderLeftWidth, s.borderRightWidth, s.borderTopWidth].map(parseFloat);
      if (((left >= 2 && top < left) || (right >= 2 && top < right)) && !['td', 'th'].includes(tag)) error('side-stripe', 'a side stripe; a status is a tinted message with an icon', el);
      if (COLOURED.some((hex) => same(s.backgroundColor, hex)) && outlined(s) && !action && tag !== 'label') error('coloured-border', 'a border on a beige, sand or green box; its tone separates it', el);
      if (el.classList.contains('alert') && !el.classList.contains('alert-outline') && (top > 0 || left > 0)) error('message-border', 'a tinted alert has no border; the outlined look is alert-outline', el);
    },
    function surfaces({ el, s, r, tag }) {
      if (!opaque(s.backgroundColor) || r.width * r.height <= 60000 || ['img', 'video', 'picture', 'svg'].includes(tag) || el.closest('header, footer, nav, .alert, .message') || framesMedia(el, r)) return;
      if (!SURFACES.some((hex) => same(s.backgroundColor, hex))) error('surface', `a ${s.backgroundColor} surface; surfaces are white, beige and sand, plus one green block`, el);
      if (same(s.backgroundColor, '#003017')) page.greens++;
    },
    function boxes({ el, s, tag, action }) {
      if (!isBox(s) || !padded(s) || action || ['input', 'select', 'textarea', 'label', 'td', 'th', 'tr', 'table'].includes(tag)) return;
      const parent = nearestBox(el);
      if (parent) {
        const ps = getComputedStyle(parent);
        if (surfaceOf(ps) === surfaceOf(s) && (outlined(s) || outlined(ps) || s.boxShadow !== 'none')) error('nested-box', 'a box in a box of the same surface; nest white cards in a beige or sand box only, one level deep', el);
      }
      if (outlined(s) && parseFloat(s.borderTopLeftRadius) === 0 && same(surfaceOf(s), '#FFFFFF')) error('boxed-content', 'a square outlined box; a repeated card or filter box is white, 1px light grey, rounded-2, and plain content stands on whitespace', el);
    },
    function images({ el, r, tag }) {
      const seen = (tag === 'img' || tag === 'video') && vw >= 1440 ? shown(el) : null;
      if (seen && seen.right > seen.left && (seen.left < containerLeft - 1 || seen.right > vw - containerLeft + 1)) error('container', `an image ${Math.round(r.width)}px wide bleeds past the 1314px container`, el);
      if (tag === 'img' && el.closest('.product-tile, [class*="gallery"]') && Math.abs(r.width / r.height - 16 / 9) > 0.06) error('product-media', `product media at ${(r.width / r.height).toFixed(2)}:1; product media are 16:9 (aspect-video)`, el);
    },
    // Stand-ins: an image area holds a photo, or the block goes without it; never an empty grey box
    function emptyImage({ el, s, r }) {
      if (r.width * r.height < 10000 || el.closest('header, footer, nav') || (s.backgroundImage && s.backgroundImage !== 'none')) return;
      if (!GREYS.some((hex) => same(s.backgroundColor, hex)) || (el.textContent || '').trim() || el.querySelector('img, video, picture, iframe, svg, canvas')) return;
      error('empty-image', 'an empty grey image box; use the live shop\'s photo, or lay the block out without the image', el);
    },
    function eyebrow({ el, s, size }) {
      const next = el.nextElementSibling;
      if (ownText(el) && next && /^H[1-6]$/.test(next.tagName) && size <= 14 && (s.textTransform === 'uppercase' || parseFloat(s.letterSpacing) > 0.5) && !el.closest('[class*="badge"], [class*="pill"]')) error('eyebrow', 'an eyebrow above a heading; the heading carries the point', el);
    },
    function motion({ el, s }) {
      const durations = s.transitionDuration.split(',').map((d) => parseFloat(d) * (d.includes('ms') ? 1 : 1000));
      if (s.transitionProperty !== 'none' && durations.some((d) => d > 300)) error('motion', `a ${Math.max(...durations)}ms transition; keep 100–300ms`, el);
      if (/\b(?:width|height|padding|margin|top|left)\b/.test(s.transitionProperty)) error('motion', `animates ${s.transitionProperty}; animate transform, opacity and colour (grid-template-rows for expand)`, el);
    },
  ];

  // The nearest padded box above an element, skipping full-width bands without an outline
  function nearestBox(el) {
    for (let p = el.parentElement; p && p !== scope.parentElement; p = p.parentElement) {
      const ps = getComputedStyle(p);
      if (isBox(ps) && padded(ps) && !(p.getBoundingClientRect().width >= vw - 1 && !outlined(ps))) return p;
    }
    return null;
  }

  for (const el of [scope, ...scope.querySelectorAll('*')]) {
    if (exempt(el) || !visible(el)) continue;
    const s = getComputedStyle(el);
    const tag = el.tagName.toLowerCase();
    const ctx = { el, s, r: el.getBoundingClientRect(), tag, action: tag === 'a' || tag === 'button' || el.getAttribute('role') === 'button', size: parseFloat(s.fontSize), bold: parseInt(s.fontWeight, 10) >= 700 };
    if (tag === 'h1') page.h1++;
    for (const rule of rules) rule(ctx);
  }

  if (page.h1 !== 1) warn('h1', `${page.h1} h1 elements; one per page or variant`, scope);
  if (page.greens > 1) error('green-block', `${page.greens} green blocks; at most one per page`, scope);
  if (document.documentElement.scrollWidth > vw + 1) error('overflow', `horizontal overflow of ${document.documentElement.scrollWidth - vw}px`, document.documentElement);

  const flat = (map) => [...map].map(([key, { count, where }]) => `${key}${where ? ` · ${where}` : ''}${count > 1 ? ` (${count}×)` : ''}`);
  return { errors: flat(errors), warnings: flat(warnings) };
}
