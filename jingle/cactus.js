// Draws the saguaro behind the jingle sign and wraps it in twinkling
// Christmas lights. Purely decoration; the sign itself is run by ../sign/sign.js.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const body = document.getElementById('cactus-body');
  const lightsEl = document.getElementById('cactus-lights');
  if (!body || !lightsEl) return;

  const el = (tag, attrs) => {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  };

  // Columns: centre x, top y, bottom y, width. Arms join the trunk with an elbow.
  const TRUNK = { x: 205, top: 30, bottom: 560, w: 68 };
  const ARMS = [
    { x: 78, top: 120, elbow: 380, w: 52 },   // far left
    { x: 128, top: 60, elbow: 400, w: 46 },   // inner left, tall
    { x: 330, top: 95, elbow: 330, w: 52 }    // right
  ];

  function column(c, bottom) {
    const g = el('g', {});
    g.appendChild(el('rect', {
      x: c.x - c.w / 2, y: c.top, width: c.w, height: bottom - c.top,
      rx: c.w / 2, fill: 'url(#cactus-skin)'
    }));
    // Ribs running up the cactus
    for (const f of [-0.28, 0, 0.28]) {
      g.appendChild(el('line', {
        x1: c.x + f * c.w, y1: c.top + c.w * 0.35, x2: c.x + f * c.w, y2: bottom,
        stroke: '#26300F', 'stroke-width': 2.2, opacity: 0.45, 'stroke-linecap': 'round'
      }));
    }
    return g;
  }

  for (const a of ARMS) {
    // Elbow: out from the trunk, then curving up into the arm
    const dir = a.x < TRUNK.x ? -1 : 1;
    const startX = TRUNK.x;
    const r = Math.min(40, Math.abs(a.x - startX) * 0.6);
    const d = `M${startX},${a.elbow + 10} L${a.x - dir * r},${a.elbow + 10} Q${a.x},${a.elbow + 10} ${a.x},${a.elbow + 10 - r} L${a.x},${a.elbow - 30}`;
    body.appendChild(el('path', { d, fill: 'none', stroke: '#56602F', 'stroke-width': a.w, 'stroke-linecap': 'round' }));
    body.appendChild(column(a, a.elbow - 10));
  }
  body.appendChild(column(TRUNK, TRUNK.bottom));

  // String lights wrapped around each column: a wire crossing the front on a
  // slant, with bulbs spaced along it.
  const COLORS = ['#FF3B30', '#34E06B', '#FFD24A', '#3FA9FF', '#FF8A2A', '#3FF0D8'];
  let n = 0;

  function wrap(c, bottom) {
    const pitch = c.w * 1.25;
    for (let y = c.top + 26; y < bottom; y += pitch) {
      const x0 = c.x - c.w / 2;
      const x1 = c.x + c.w / 2;
      const yEnd = y + pitch * 0.55;
      lightsEl.appendChild(el('path', {
        d: `M${x0},${y} Q${c.x},${y + pitch * 0.38} ${x1},${yEnd}`,
        fill: 'none', stroke: '#1C2410', 'stroke-width': 1.4, opacity: 0.8
      }));
      for (let i = 0; i < 3; i++) {
        const t = (i + 0.5) / 3;
        // Point on the quadratic curve
        const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * c.x + t * t * x1;
        const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + pitch * 0.38) + t * t * yEnd;
        const color = COLORS[n++ % COLORS.length];
        const g = el('g', { class: 'xmas-light' });
        g.style.animationDelay = `${(-Math.random() * 4).toFixed(2)}s`;
        g.style.animationDuration = `${(2.5 + Math.random() * 2.5).toFixed(2)}s`;
        g.appendChild(el('circle', { cx: px, cy: py, r: 10, fill: color, opacity: 0.8, filter: 'url(#light-glow)' }));
        g.appendChild(el('circle', { cx: px, cy: py, r: 4.6, fill: color }));
        g.appendChild(el('circle', { cx: px - 1.3, cy: py - 1.3, r: 1.7, fill: '#FFFFFF', opacity: 0.8 }));
        lightsEl.appendChild(g);
      }
    }
  }

  for (const a of ARMS) wrap(a, a.elbow - 20);
  wrap(TRUNK, 330);
})();
