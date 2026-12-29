/*
 * Interactive city map.
 * Finds every <img> showing images/city-map.svg, loads data/map.json (relative to the image)
 * and draws the points on top, with one checkbox per layer.
 * Coordinates in map.json: x 0–936, y 0–624 (same as the grid in city-map.svg).
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const VIEW_BOX = '0 0 964 650';
  const OFFSET = { x: 24, y: 20 };

  const STYLE = {
    heist:      { shape: 'circle', fill: '#c62828' },
    bar:        { shape: 'rect',   fill: '#1e63c4' },
    shop:       { shape: 'rect',   fill: '#2e7d32' },
    other:      { shape: 'circle', fill: '#5f6b78' },
    accomplice: { shape: 'dot',    fill: '#f9a825' },
    npc:        { shape: 'dot',    fill: '#8e44ad' },
    tool:       { shape: 'dot',    fill: '#6d4c41' }
  };
  const ORDER = ['heist', 'bar', 'shop', 'other', 'accomplice', 'npc', 'tool'];
  const LABELS = {
    de: { heist: 'Coups', bar: 'Kneipen', shop: 'Läden', other: 'Sonstige', accomplice: 'Komplizen', npc: 'NPCs', tool: 'Werkzeug', layers: 'Ebenen:' },
    en: { heist: 'Heists', bar: 'Bars', shop: 'Shops', other: 'Other', accomplice: 'Accomplices', npc: 'NPCs', tool: 'Tools', layers: 'Layers:' }
  };

  function pageLang() {
    return (document.documentElement.lang || 'de').toLowerCase().startsWith('en') ? 'en' : 'de';
  }

  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const key in attrs) e.setAttribute(key, attrs[key]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function localized(value, lang) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value.de || value.en || '';
  }

  /* Draws the points into an <svg viewBox="0 0 964 650">. Returns the created elements. */
  function drawPoints(svg, points, options) {
    const lang = (options && options.lang) || pageLang();
    const link = options && options.link;
    return points.map(function (p) {
      const style = STYLE[p.type] || STYLE.other;
      const href = link && p.page ? link(p.page) : null;
      const g = el(href ? 'a' : 'g', {
        class: 'city-map__point',
        'data-type': p.type,
        transform: 'translate(' + (p.x + OFFSET.x) + ',' + (p.y + OFFSET.y) + ')'
      }, svg);
      if (href) g.setAttribute('href', href);

      const name = localized(p.name, lang);
      const note = localized(p.note, lang);
      el('title', {}, g).textContent = (p.code ? p.code + ' · ' : '') + name + (note ? ' – ' + note : '');

      const shapeAttrs = { fill: style.fill, stroke: '#fff', 'stroke-width': 1.5 };
      if (style.shape === 'rect') {
        el('rect', Object.assign({ x: -11, y: -9, width: 22, height: 18, rx: 3 }, shapeAttrs), g);
      } else {
        el('circle', Object.assign({ r: style.shape === 'dot' ? 6 : 10 }, shapeAttrs), g);
      }
      if (p.code && style.shape !== 'dot') {
        const small = p.type !== 'heist';
        el('text', {
          y: small ? 3 : 4,
          'text-anchor': 'middle',
          'font-size': small ? 9 : 11,
          'font-weight': 'bold',
          'font-family': 'Arial, Helvetica, sans-serif',
          fill: '#fff'
        }, g).textContent = p.code;
      }
      return g;
    });
  }

  /* Map page links: "locations/bank.md" -> "../locations/bank/" (relative to /map/). */
  function sitePageLink(page) {
    return '../' + page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
  }

  function buildControls(types, svg, lang) {
    const box = document.createElement('div');
    box.className = 'city-map__controls';
    const title = document.createElement('span');
    title.textContent = LABELS[lang].layers;
    box.appendChild(title);
    types.forEach(function (type) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = true;
      input.addEventListener('change', function () {
        svg.querySelectorAll('[data-type="' + type + '"]').forEach(function (node) {
          node.style.display = input.checked ? '' : 'none';
        });
      });
      const swatch = document.createElement('span');
      swatch.className = 'city-map__swatch';
      swatch.style.background = (STYLE[type] || STYLE.other).fill;
      label.append(input, swatch, document.createTextNode(LABELS[lang][type] || type));
      box.appendChild(label);
    });
    return box;
  }

  async function enhance(img) {
    const lang = pageLang();
    let data;
    try {
      const response = await fetch(new URL('../data/map.json', img.src));
      if (!response.ok) return;
      data = await response.json();
    } catch (e) {
      return; // keep the plain image
    }

    const wrap = document.createElement('div');
    wrap.className = 'city-map';
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);

    const svg = el('svg', { viewBox: VIEW_BOX, class: 'city-map__layer', role: 'img' });
    wrap.appendChild(svg);
    drawPoints(svg, data.points, { lang: lang, link: sitePageLink });

    const present = ORDER.filter(function (t) { return data.points.some(function (p) { return p.type === t; }); });
    wrap.parentNode.insertBefore(buildControls(present, svg, lang), wrap);
  }

  function init() {
    document.querySelectorAll('img[src*="city-map.svg"]:not([data-city-map-skip])').forEach(enhance);
  }

  window.CityMap = { drawPoints: drawPoints, STYLE: STYLE, LABELS: LABELS, OFFSET: OFFSET, VIEW_BOX: VIEW_BOX };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
