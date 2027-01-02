/*
 * Interactive floor plans.
 * Finds every <img> showing images/<name>-floor-<level>.svg, loads the SVG inline and
 * data/<name>.json (relative to the image), colours each room (data-room attribute) by its loot,
 * adds $ / ? markers and tooltips and writes the loot total of the level below the plan.
 * Without JavaScript the plain plan with room numbers stays visible.
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const FILL = { loot: '#f6d77a', empty: '#d9cbb5', unknown: '#ffffff' };
  const LABELS = {
    de: { unknown: 'noch nicht untersucht', empty: 'keine Beute', total: 'Beute auf dieser Ebene', none: 'bisher keine', open: 'Räume noch offen' },
    en: { unknown: 'not checked yet', empty: 'no loot', total: 'Loot on this level', none: 'none so far', open: 'rooms still to check' }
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

  function money(value, lang) {
    return lang === 'en' ? '$' + value : value + ' $';
  }

  function weight(grams, lang) {
    if (grams < 1000) return grams + ' g';
    const kg = String(Math.round(grams / 100) / 10);
    return (lang === 'en' ? kg : kg.replace('.', ',')) + ' kg';
  }

  function sum(items, key) {
    return items.reduce(function (total, item) { return total + (item[key] || 0); }, 0);
  }

  function roomStatus(room) {
    if (!room || room.loot == null) return 'unknown';
    return room.loot.length ? 'loot' : 'empty';
  }

  function roomTitle(id, room, lang) {
    const head = (/^\d+$/.test(id) ? id + ' · ' : '') + localized(room.name, lang);
    const status = roomStatus(room);
    if (status !== 'loot') return head + ' – ' + LABELS[lang][status];
    const lines = room.loot.map(function (item) {
      return localized(item.name, lang) + ': ' + weight(item.weight, lang) + ', ' + money(item.value, lang);
    });
    return head + '\n' + lines.join('\n');
  }

  function marker(svg, x, y, text, loot) {
    const g = el('g', { class: 'floor-plan__marker', transform: 'translate(' + x + ',' + y + ')' }, svg);
    if (loot) el('circle', { r: 9, fill: '#f9a825', stroke: '#5b3a29', 'stroke-width': 1.5 }, g);
    el('text', {
      y: 4.5,
      'text-anchor': 'middle',
      'font-size': loot ? 12 : 13,
      'font-weight': loot ? 'bold' : 'normal',
      fill: loot ? '#3b2a1e' : '#8a7a66'
    }, g).textContent = text;
  }

  function decorate(svg, data, lang) {
    let items = [];
    let open = 0;
    svg.querySelectorAll('[data-room]').forEach(function (shape) {
      const id = shape.getAttribute('data-room');
      const room = data.rooms[id];
      if (!room) return;
      const status = roomStatus(room);
      shape.setAttribute('fill', FILL[status]);
      el('title', {}, shape).textContent = roomTitle(id, room, lang);

      const box = shape.getBBox();
      const numbered = /^\d+$/.test(id);
      if (status === 'loot') {
        const at = room.lootAt || [box.x + box.width - 25, box.y + box.height / 2];
        marker(svg, at[0], at[1], '$', true);
        items = items.concat(room.loot);
      } else if (status === 'unknown') {
        open++;
        // numbered rooms: right of the number; small rooms (WCs): near the bottom; otherwise centred
        const at = numbered ? [box.x + box.width - 35, box.y + box.height / 2]
          : box.width < 60 ? [box.x + box.width / 2, box.y + box.height - 7]
          : [box.x + box.width / 2, box.y + box.height / 2];
        marker(svg, at[0], at[1], '?', false);
      }
    });
    return { items: items, open: open };
  }

  async function enhance(img) {
    const match = img.getAttribute('src').match(/([\w-]+)-floor-([\w-]+)\.svg/);
    if (!match) return;
    const lang = pageLang();
    let svg, data;
    try {
      const responses = await Promise.all([
        fetch(img.src),
        fetch(new URL('../data/' + match[1] + '.json', img.src))
      ]);
      if (!responses[0].ok || !responses[1].ok) return;
      const doc = new DOMParser().parseFromString(await responses[0].text(), 'image/svg+xml');
      svg = document.importNode(doc.documentElement, true);
      data = await responses[1].json();
    } catch (e) {
      return; // keep the plain image
    }

    svg.removeAttribute('width');
    svg.removeAttribute('height');
    svg.setAttribute('class', 'floor-plan');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', img.alt || '');
    img.replaceWith(svg); // must be in the document for getBBox()

    const result = decorate(svg, data, lang);
    const text = LABELS[lang];
    const summary = document.createElement('p');
    summary.className = 'floor-plan__summary';
    summary.textContent = text.total + ': ' + (result.items.length
      ? money(sum(result.items, 'value'), lang) + ' / ' + weight(sum(result.items, 'weight'), lang)
      : text.none) + (result.open ? ' · ' + result.open + ' ' + text.open : '');
    svg.insertAdjacentElement('afterend', summary);
  }

  function init() {
    document.querySelectorAll('img[src*="-floor-"][src$=".svg"]').forEach(enhance);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
