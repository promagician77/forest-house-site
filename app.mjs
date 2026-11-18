import { ROOMS, DOORWAYS, NAV, NAV_DOORS, CURRENT_MENU, FEELINGS, JOURNEY, journey, PHASES } from './engine/house.mjs';
import { OFFERINGS, QUESTIONS, SOURCES, CHECKED, reviewNotes, jsonld, llmsTxt } from './engine/catalog.mjs';
import { convert, guessMapping, MESSAGES } from './engine/wixcsv.mjs';
import { readTable } from './engine/csv.mjs';

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = (n) => Number(n).toLocaleString('en-US');
const money = (n) => (n === 0 ? 'Free' : `$${fmt(n)}`);

// ---------- Rooms ----------
const firstFeature = (r) => r.wix[0].replace(/ paid through Stripe| with ticketing| with categories/, '');
function renderRooms() {
  $('#house').innerHTML = ROOMS.map((r) => `
    <button type="button" class="room ${r.id}" data-room="${r.id}" aria-pressed="false" aria-controls="room-panel">
      <span class="rn">${esc(r.name)}</span>
      <span class="rk">${esc(firstFeature(r))}</span>
      <span class="rd">${esc(r.doorway.split(':')[0])}</span>
    </button>`).join('');
  $('#outbuildings').innerHTML = DOORWAYS.map((d) => `
    <div class="out ${d.id === 'stripe' ? 'gate' : ''}">
      <p class="on">${esc(d.name)}</p>
      <p class="or">${esc(d.role)}</p>
      <p class="oh">${esc(d.holds)}</p>
    </div>`).join('');
  $('#house').addEventListener('click', (e) => {
    const b = e.target.closest('[data-room]');
    if (b) showRoom(b.dataset.room);
  });
  showRoom('threshold', false);
}
function showRoom(id) {
  const r = ROOMS.find((x) => x.id === id);
  for (const b of document.querySelectorAll('#house [data-room]')) b.setAttribute('aria-pressed', String(b.dataset.room === id));
  $('#room-panel').innerHTML = `
    <div>
      <h3 class="rp-name">${esc(r.name)}</h3>
      <p class="rp-menu">In the menu: ${esc(r.menu)}. Built in phase ${r.phase}.</p>
      <p>${esc(r.holds)}</p>
      <p class="rp-door"><strong>The doorway:</strong> ${esc(r.doorway)}.</p>
    </div>
    <div>
      <h4>Built with</h4>
      <ul>${r.wix.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
      <h4>Furniture you move yourself</h4>
      <ul>${r.furniture.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
    </div>`;
}

// ---------- Five minutes ----------
function renderJourney() {
  $('#feelings').innerHTML = FEELINGS.map((f) => `<span>${esc(f)}</span>`).join('');
  $('#path-choices').innerHTML = Object.entries(JOURNEY.paths).map(([k, p], i) => `
    <label><input type="radio" name="path" value="${k}" ${i === 0 ? 'checked' : ''}> ${esc(p.label)}</label>`).join('');
  $('#path-choices').addEventListener('change', (e) => drawPath(e.target.value));
  drawPath('learn');
}
function drawPath(path) {
  $('#journey').innerHTML = journey(path).map((s) => `
    <li data-at="${s.at}">
      <span class="at">${s.at}</span>
      <span><span class="jt">${esc(s.title)}</span><span class="jx">${esc(s.text)}</span></span>
      <span class="jf">${esc(s.feel)}</span>
    </li>`).join('');
}

// ---------- Menu ----------
function renderMenu() {
  $('#menu-intro').textContent = `Today the menu holds ${CURRENT_MENU.items.length} items, and ${CURRENT_MENU.toHash.length} of them open onto "#", a link to nowhere. The new one holds ${NAV.length}, each a real page with its own address, and two quiet doors to the houses that already exist.`;
  $('#menu-bar').innerHTML = `
    <ul class="menu-top">${NAV.map((n) => `
      <li><span class="mt">${esc(n.label)}</span><ul>${n.children.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></li>`).join('')}
    </ul>
    <p class="menu-doors"><span class="hint">Doors out:</span>${NAV_DOORS.map((d) => `<span class="door">${esc(d.label)}</span> <span class="hint">opens ${esc(DOORWAYS.find((x) => x.id === d.to).name)}</span>`).join(' ')}</p>`;
  $('#current-menu').innerHTML = CURRENT_MENU.items.map((m) => `<li>${esc(m)}${CURRENT_MENU.toHash.includes(m) ? ' <span class="hash">opens "#"</span>' : ''}</li>`).join('');
}

// ---------- To mend ----------
function renderMend() {
  const notes = Object.fromEntries(OFFERINGS.map((o) => [o.id, reviewNotes(o, CHECKED)]));
  const passed = OFFERINGS.filter((o) => notes[o.id].some((n) => n.code === 'date-passed'));
  const link = (k, text) => `<a href="${SOURCES[k].url}">${esc(text)}</a>`;
  const items = [
    {
      title: 'An opening date that has already come',
      seen: `The ${link('home', 'home page')} still says "Opening October 31, 2026, as a Founding Year" for ${passed.length} offerings: ${passed.map((o) => o.name).join(', ')}.`,
      fix: 'Each course page carries one status, Opening, Open or Full, set in one place in the CMS.',
    },
    {
      title: 'Two sets of prices in public',
      seen: `The ${link('about', 'About page')} lists SoulMirror at $296 for 60 minutes and $444 for 90, and the immersion at $1,111. The VoyageOhio interview of May 2026 gives $111 for 45 minutes, $222 for 90, and $333. The home page shows none.`,
      fix: 'One price per offering, shown on its own page and in its structured data, once you confirm which is current.',
    },
    {
      title: 'One immersion, three names',
      seen: `The home page calls it the Living Earth Immersion, the Living Earth Remembrance Immersion, and Living Earth Remembrance Immersions.`,
      fix: 'One name, one page, one address; the old addresses redirect to it.',
    },
    {
      title: 'Menu doors that open onto nothing',
      seen: `${CURRENT_MENU.toHash.length} of the ${CURRENT_MENU.items.length} menu items (${CURRENT_MENU.toHash.join(', ')}) open to "#", and the whole menu repeats inside More.`,
      fix: `${NAV.length} menu items, each a page you can rename or reorder in the Editor.`,
    },
    {
      title: 'Loose threads in the page',
      seen: 'The shop’s cart address is printed as raw text twice, and the footer links the Terms but no privacy policy.',
      fix: 'A cart icon from Wix Stores, and a privacy page in the footer, which the shop and the forms need anyway.',
    },
    {
      title: 'Hard to find by name',
      seen: 'In the search tool I used, only your home, About and Terms pages came back for your domain; searches for "Yellow Envelope Seminary" and "SoulMirror" did not return your own pages. That tool is not Google, so the true picture comes from Search Console.',
      fix: 'A sitemap submitted in Phase 4, every page inspected and confirmed indexed, and the same page addresses kept where they exist today.',
    },
  ];
  $('#mend-list').innerHTML = items.map((i) => `
    <li><h3>${esc(i.title)}</h3><p class="seen">${i.seen}</p><p class="fix"><strong>In the new house:</strong> ${esc(i.fix)}</p></li>`).join('');
}

// ---------- Catalog ----------
const KIND = { school: 'School', course: 'Course', service: 'Session', podcast: 'Podcast', membership: 'Circle', fund: 'Scholarship' };
function renderCatalog() {
  $('#catalog-list').innerHTML = OFFERINGS.map((o) => {
    const notes = reviewNotes(o, CHECKED);
    const prices = o.prices.filter((p) => p.amount != null || p.label);
    return `
    <li>
      <div>
        <p class="cn">${esc(o.name)}</p>
        <p class="ck">${KIND[o.kind]}, at ${esc(o.path)}</p>
        <p class="cs">${esc(o.summary)} <span class="draft">Draft, for your words.</span></p>
      </div>
      <div>
        ${prices.length ? `<ul class="prices">${prices.map((p) => `<li><span>${esc(p.label)}</span><span>${p.amount == null ? '' : money(p.amount)} <span class="src">${p.source === 'voyage' ? 'interview' : SOURCES[p.source].label.replace('the ', '')}</span></span></li>`).join('')}</ul>` : '<p class="calm">No price published yet.</p>'}
      </div>
      <div class="notes-col">
        ${notes.length ? `<ul class="notes">${notes.map((n) => `<li>${esc(n.text)}</li>`).join('')}</ul>` : '<p class="calm">Nothing disagrees.</p>'}
      </div>
      <details><summary>Structured data for this page</summary><pre tabindex="0">${esc(JSON.stringify(jsonld(o), null, 2))}</pre></details>
    </li>`;
  }).join('');
  $('#faq').innerHTML = QUESTIONS.map((x) => `
    <dt>${esc(x.q)}</dt>
    <dd>${esc(x.a)}<span class="src">${x.source ? `From ${esc(SOURCES[x.source].label)}.` : 'From your brief.'} Draft, for your words.</span></dd>`).join('');
  $('#llms').textContent = llmsTxt();
}

// ---------- Shop import ----------
const FIELDS = [
  ['sku', 'SKU'], ['name', 'Name'], ['description', 'Description'], ['retail', 'Retail price'], ['cost', 'Wholesale'],
  ['category', 'Category'], ['weight', 'Weight'], ['qty', 'Quantity'], ['isbn', 'ISBN'], ['upc', 'UPC'], ['brand', 'Maker'],
];
const GROUPS = [['error', 'Left out'], ['fix', 'Changed to fit Wix'], ['warn', 'Worth a look'], ['note', 'For your information']];
let source = null;
const urls = [];

function loadText(text, label) {
  const { header, records } = readTable(text);
  if (!header.length) { $('#import-out').innerHTML = '<p class="empty">That file has no header row. Wix needs one, and so does this converter.</p>'; return; }
  source = { text, label, header };
  const map = guessMapping(header);
  const opts = (sel) => ['<option value="">(none)</option>', ...header.map((h) => `<option ${h === sel ? 'selected' : ''}>${esc(h)}</option>`)].join('');
  $('#mapping').innerHTML = `
    <h3>Columns in ${esc(label)}</h3>
    <p class="hint">${fmt(records.length)} rows. Guessed from the column names; change any that are wrong.</p>
    ${FIELDS.map(([k, l]) => `<div class="row"><label for="map-${k}">${l}</label><select id="map-${k}" data-field="${k}">${opts(map[k])}</select></div>`).join('')}
    <div class="row"><span>Images</span><span>${map.images.length ? map.images.map(esc).join(', ') : '<em>none found</em>'}</span></div>`;
  $('#mapping').dataset.images = JSON.stringify(map.images);
  $('#mapping').hidden = false;
  $('#options').hidden = false;
  run();
}

function run() {
  if (!source) return;
  const mapping = { images: JSON.parse($('#mapping').dataset.images || '[]') };
  for (const s of document.querySelectorAll('#mapping select')) mapping[s.dataset.field] = s.value || undefined;
  let r;
  try {
    r = convert(source.text, { mapping, markup: Number($('#opt-markup').value) || 2, collection: $('#opt-collection').value.trim(), inventory: $('#opt-inventory').value });
  } catch (err) {
    $('#import-out').innerHTML = `<p class="empty">${esc(err.message)}</p>`;
    return;
  }
  while (urls.length) URL.revokeObjectURL(urls.pop());
  const groups = GROUPS.map(([level, title]) => {
    const codes = Object.keys(r.counts).filter((c) => MESSAGES[c][0] === level);
    if (!codes.length) return '';
    return `<h3>${title}</h3>${codes.map((c) => {
      const ex = r.issues.filter((i) => i.code === c).slice(0, 5);
      return `<details><summary><span class="n">${fmt(r.counts[c])}</span>${esc(MESSAGES[c][1])}</summary><ul>${ex.map((i) => `<li>Line ${i.line}${i.sku ? `, SKU ${esc(i.sku)}` : ''}${i.detail ? `: ${esc(i.detail.length > 90 ? i.detail.slice(0, 90) + '…' : i.detail)}` : ''}</li>`).join('')}${r.counts[c] > ex.length ? `<li>and ${fmt(r.counts[c] - ex.length)} more</li>` : ''}</ul></details>`;
    }).join('')}`;
  }).join('');
  const rows = r.products.slice(0, 8).map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${esc(p.price)}</td><td class="num">${esc(p.cost)}</td><td>${p.inventory === 'OutOfStock' ? 'Out of stock' : p.inventory === 'InStock' ? 'In stock' : esc(p.inventory)}</td><td class="num">${p.productImageUrl ? p.productImageUrl.split(';').length : 0}</td><td>${esc(p.collection.replace(/;/g, ', '))}</td></tr>`).join('');
  const links = r.files.map((f) => {
    const u = URL.createObjectURL(new Blob([f.csv], { type: 'text/csv' }));
    urls.push(u);
    return `<a class="dl" href="${u}" download="${f.name}">Download ${f.name} (${fmt(f.rows)} products)</a>`;
  }).join('');
  $('#import-out').innerHTML = `
    <p class="verdict" id="verdict">${fmt(r.written)} of ${fmt(r.inputRows)} products ready for Wix, in ${r.files.length} file${r.files.length === 1 ? '' : 's'}${r.skipped ? `; ${fmt(r.skipped)} left out, with the reasons below` : ''}.</p>
    <div class="issues" id="issues">${groups || '<p>Nothing needed changing.</p>'}</div>
    ${r.products.length ? `<h3>The first ${Math.min(8, r.products.length)} products</h3>
    <div class="table-wrap" tabindex="0" role="region" aria-label="Converted products"><table><thead><tr><th scope="col">Name</th><th scope="col" class="num">Price</th><th scope="col" class="num">Cost</th><th scope="col">Stock</th><th scope="col" class="num">Images</th><th scope="col">Collections</th></tr></thead><tbody>${rows}</tbody></table></div>` : ''}
    <p class="downloads" id="downloads">${links}</p>
    <p class="hint">Import in Wix under Store Products, then Import. Try the first ten products on their own before the whole file.</p>`;
}

function wireImporter() {
  $('#file').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (f) loadText(await f.text(), f.name);
  });
  $('#use-sample').addEventListener('click', async () => {
    const t = await (await fetch('data/supplier-sample.csv')).text();
    loadText(t, 'the sample file');
  });
  $('#convert').addEventListener('click', run);
  $('#options').addEventListener('change', run);
  $('#mapping').addEventListener('change', run);
}

// ---------- Phases ----------
function renderPhases() {
  $('#phase-list').innerHTML = PHASES.map((p) => `
    <li><span class="pn">Phase ${p.n}</span><h3>${esc(p.title)}</h3><ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></li>`).join('');
}

// ---------- Measured ----------
async function renderMeasured() {
  const d = await (await fetch('data/results.json')).json();
  const L = d.large;
  const measured = [
    `${d.tests.pass} of ${d.tests.total} unit tests pass for the converter, the catalog and the plan.`,
    d.mutation && `${d.mutation.caught} of ${d.mutation.mutants} bugs planted on purpose were caught by those tests, from a dropped ISBN check digit to a sold-out item shown in stock.`,
    `${d.jsonld.drafts} structured-data drafts type-check against schema.org's vocabulary (schema-dts types, TypeScript ${esc(d.jsonld.tsc.replace('Version ', ''))}); ${d.jsonld.planted.filter((p) => p.rejected).length} planted mistakes, such as a misspelled property, are rejected.`,
    `A ${fmt(L.inputRows)}-row supplier file with known faults became ${fmt(L.written)} products in ${L.files.length} Wix files (${L.files.map((f) => fmt(f.rows)).join(', ')} rows) in ${fmt(L.ms)} ms. Every row was read back and re-checked against the import rules: ${L.rowProblems} broken. The ${fmt(L.expected.duplicates)} repeated SKUs and ${fmt(L.expected.noPrice)} unpriced rows were reported exactly.`,
    `${fmt(d.roundTrip.identical)} of ${fmt(d.roundTrip.rows)} random rows of awkward text (commas, quotes, line breaks, accents) came back unchanged after writing and reading.`,
    d.siteQa && `This page: ${d.siteQa.passed} of ${d.siteQa.total} browser checks pass, with ${d.siteQa.axeViolations} accessibility violations found by axe-core at desktop and phone widths.`,
    `Your public pages were read on ${new Date(d.checked + 'T12:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}: the home page, About and the Terms.`,
  ].filter(Boolean);
  const notMeasured = [
    'No import into a live Wix store yet. The columns and limits come from Wix’s help article; the first step of Phase 2 is a ten-product test import.',
    'No real AzureGreen file. The sample rows are invented; the converter matches columns by name and lets you correct any it guesses wrong.',
    'Whether an app such as Inventory Source can route AzureGreen orders from Wix automatically on your plan. To confirm with them before you pay for one.',
    'Whether Wix offers llms.txt on your plan; Wix currently lists it as available on some sites.',
    'Your AI visibility score. Wix’s AI Visibility Overview needs a Premium site, so it starts after launch.',
    'How Google indexes the current site. That needs your Search Console access.',
    'Speed of the new site, since it is not built yet.',
    'Your words. Every summary and answer here is a draft from your public pages.',
  ];
  $('#measured-list').innerHTML = measured.map((m) => `<li>${m}</li>`).join('');
  $('#not-measured-list').innerHTML = notMeasured.map((m) => `<li>${esc(m)}</li>`).join('');
  $('#hero-proof').textContent = `Drafted from your public pages on ${new Date(d.checked + 'T12:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}. The product converter on this page was tested on a ${fmt(L.inputRows)}-row file.`;
}

renderRooms();
renderJourney();
renderMenu();
renderMend();
renderCatalog();
wireImporter();
renderPhases();
renderMeasured().finally(() => { document.documentElement.dataset.ready = 'true'; });
