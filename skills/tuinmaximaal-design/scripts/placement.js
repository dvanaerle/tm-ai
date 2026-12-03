// Placement check for a repeated component (option cards, product tiles, rows).
// Run in the page (Playwright `page.evaluate`, Chrome DevTools `evaluate_script`) with the component's selector:
//   placement('label.option-card')
// For every part of the component (a text block or a form control, keyed by its class path inside the instance and
// its occurrence), it compares the part's left edge across all visible instances, and, for parts on the first text line,
// their vertical offset from that line.
// `drift` lists parts that sit in different places on different instances: every entry is a finding, or a reason in the rationale.
// `edges` gives each instance's distinct left edges, so one left edge per text column can be read off at a glance.
function placement(selector, tolerance = 1) {
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const textLeft = (el) => { const r = document.createRange(); r.selectNodeContents(el); const rects = [...r.getClientRects()]; return rects.length ? rects[0] : null; };
  const key = (el, root) => { const path = []; for (let n = el; n && n !== root; n = n.parentElement) path.unshift(n.tagName.toLowerCase() + (n.classList.length ? '.' + [...n.classList].sort().join('.') : '')); return path.join('>'); };
  const parts = (root) => [...root.querySelectorAll('*')].filter((el) => visible(el) && (
    el.matches('input:not(.sr-only):not([type=hidden]), button, a, img, svg, [role=radio], [role=checkbox]') ||
    [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())));
  const instances = [...document.querySelectorAll(selector)].filter(visible);
  const byPart = new Map();
  const edges = instances.map((inst, i) => {
    const box = inst.getBoundingClientRect();
    const ps = parts(inst).map((el) => {
      const isText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const r = (isText && textLeft(el)) || el.getBoundingClientRect();
      const right = isText ? (() => { const g = document.createRange(); g.selectNodeContents(el); return g.getBoundingClientRect().right; })() : r.right;
      return { el, x: Math.round(r.left - box.left), right: Math.round(right - box.left), top: r.top, h: r.height };
    });
    const firstLine = ps.find((p) => p.h > 0 && [...p.el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
    const seen = new Map();
    for (const p of ps) {
      const base = key(p.el, inst);
      const n = (seen.get(base) || 0) + 1; seen.set(base, n);
      const k = n > 1 ? `${base} #${n}` : base;
      const dy = firstLine ? Math.round(p.top + p.h / 2 - (firstLine.top + firstLine.h / 2)) : null;
      if (!byPart.has(k)) byPart.set(k, []);
      byPart.get(k).push({ i, x: p.x, right: p.right, dy, onFirstLine: dy !== null && Math.abs(dy) < firstLine.h, text: p.el.textContent.trim().slice(0, 24) });
    }
    return { i, name: (firstLine?.el.textContent.trim() || '').slice(0, 30), edges: [...new Set(ps.map((p) => p.x))].sort((a, b) => a - b) };
  });
  const spread = (vals) => Math.max(...vals) - Math.min(...vals);
  const drift = [...byPart].filter(([, v]) => v.length > 1).flatMap(([k, v]) => {
    const out = [];
    // A part drifts when neither its left nor its right edge holds (a right-aligned price keeps its right edge).
    if (spread(v.map((p) => p.x)) > tolerance && spread(v.map((p) => p.right)) > tolerance) out.push({ part: k, axis: 'x', values: v.map((p) => `${p.text || '#' + p.i}: ${p.x}`) });
    // Vertical drift only counts for parts that sit on the first text line somewhere (a radio, a price, a badge next to the name).
    const dys = v.map((p) => p.dy).filter((d) => d !== null);
    if (v.some((p) => p.onFirstLine) && dys.length > 1 && spread(dys) > tolerance) out.push({ part: k, axis: 'y from first line', values: v.map((p) => `${p.text || '#' + p.i}: ${p.dy}`) });
    return out;
  });
  return { width: innerWidth, instances: instances.length, drift, edges };
}
