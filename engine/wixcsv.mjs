// Turns a supplier product file (AzureGreen or any other) into Wix Stores import files.
// Column rules and limits follow Wix's help article "Importing Products to Wix Stores".
import { readTable, toCsv } from './csv.mjs';

// The 24 template columns, in Wix's order (one product option, one info section, one custom text field).
export const WIX_HEADER = [
  'handleId', 'fieldType', 'name', 'description', 'productImageUrl', 'collection', 'sku', 'ribbon',
  'price', 'surcharge', 'visible', 'discountMode', 'discountValue', 'inventory', 'weight', 'cost',
  'productOptionName1', 'productOptionType1', 'productOptionDescription1',
  'additionalInfoTitle1', 'additionalInfoDescription1',
  'customTextField1', 'customTextCharLimit1', 'customTextMandatory1',
];
export const REQUIRED_COLUMNS = ['handleId', 'fieldType', 'name', 'price'];

export const LIMITS = {
  name: 80,
  description: 8000,
  images: 15,
  sku: 40,
  ribbon: 20,
  infoTitle: 50,
  infoDescription: 8000,
  digits: 9,
  rowsPerFile: 5000,
};
export const IMAGE_TYPES = /\.(jpe?g|png|gif)$/i;

export const DEFAULTS = {
  markup: 2,            // retail = wholesale x markup, used only when the file has no retail price
  useRetail: true,      // prefer the supplier's suggested retail price when present
  collection: '',       // a collection every converted product joins, e.g. "Apothecary"
  ribbon: '',
  inventory: 'status',  // 'status' writes InStock / OutOfStock; 'number' writes the supplier quantity
  handlePrefix: 'ag-',
  infoTitle: 'Details',
};

const SYNONYMS = {
  sku: ['sku', 'item', 'itemnumber', 'itemno', 'item#', 'productcode', 'code', 'partnumber', 'stocknumber', 'stockcode'],
  name: ['name', 'productname', 'title', 'itemname', 'producttitle', 'shortdescription'],
  description: ['longdescription', 'description', 'fulldescription', 'productdescription', 'details', 'bodyhtml', 'body', 'itemdescription'],
  retail: ['msrp', 'retail', 'retailprice', 'suggestedretail', 'suggestedretailprice', 'srp', 'listprice'],
  cost: ['wholesale', 'wholesaleprice', 'yourcost', 'cost', 'yourprice', 'dealerprice', 'netprice', 'unitprice', 'price'],
  weight: ['weight', 'shippingweight', 'weightlbs', 'wt', 'lbs'],
  isbn: ['isbn', 'isbn13', 'isbn10'],
  upc: ['upc', 'barcode', 'ean', 'gtin'],
  category: ['category', 'categories', 'department', 'collection', 'type', 'producttype'],
  qty: ['qty', 'quantity', 'stock', 'inventory', 'onhand', 'available', 'qtyavailable'],
  brand: ['brand', 'manufacturer', 'vendor', 'maker'],
};
const norm = (h) => String(h).toLowerCase().replace(/[^a-z0-9#]/g, '');

export function guessMapping(header) {
  const keys = header.map(norm);
  const used = new Set();
  const map = {};
  for (const [field, words] of Object.entries(SYNONYMS)) {
    let hit = -1;
    for (const w of words) { hit = keys.findIndex((k, i) => k === w && !used.has(i)); if (hit >= 0) break; }
    if (hit < 0) for (const w of words) { hit = keys.findIndex((k, i) => w.length >= 5 && k.includes(w) && !used.has(i)); if (hit >= 0) break; }
    if (hit >= 0) { map[field] = header[hit]; used.add(hit); }
  }
  map.images = header.filter((h, i) => !used.has(i) && /image|picture|photo|img/.test(norm(h)));
  return map;
}

// Money: positive, at most 2 decimals and 9 digits in all.
export const money = (v) => {
  if (v == null || v === '') return null;
  const n = Number(String(v).replace(/[$,\s]/g, ''));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100) / 100;
};
export const digitsOk = (n, decimals) => {
  const t = n.toFixed(decimals).replace(/\.?0+$/, '');
  const [a, b = ''] = t.split('.');
  return a.replace(/^0+(?=\d)/, '').length + b.length <= LIMITS.digits && b.length <= decimals;
};

export function isbnValid(raw) {
  const s = String(raw).replace(/[-\s]/g, '').toUpperCase();
  if (/^\d{13}$/.test(s)) {
    const sum = [...s].reduce((acc, d, i) => acc + Number(d) * (i % 2 ? 3 : 1), 0);
    return sum % 10 === 0;
  }
  if (/^\d{9}[\dX]$/.test(s)) {
    const sum = [...s].reduce((acc, d, i) => acc + (d === 'X' ? 10 : Number(d)) * (10 - i), 0);
    return sum % 11 === 0;
  }
  return false;
}

const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const stripTags = (s) => s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export function shortenName(name) {
  if (name.length <= LIMITS.name) return name;
  const cut = name.slice(0, LIMITS.name + 1);
  const space = cut.lastIndexOf(' ');
  const out = (space >= 40 ? cut.slice(0, space) : name.slice(0, LIMITS.name)).replace(/[\s,;:\-–(]+$/, '');
  return out.slice(0, LIMITS.name);
}

export function cleanDescription(html) {
  let s = String(html ?? '');
  const before = s;
  s = s.replace(/<(script|style|iframe|object|embed)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<(script|style|iframe|object|embed)\b[^>]*\/?>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
  return { text: s, cleaned: s !== before };
}

export function shortenDescription(s) {
  if (s.length <= LIMITS.description) return s;
  const plain = stripTags(s);
  if (plain.length <= LIMITS.description) return plain;
  const cut = plain.slice(0, LIMITS.description);
  const end = cut.lastIndexOf('. ');
  return end > LIMITS.description * 0.6 ? cut.slice(0, end + 1) : cut;
}

export function collectImages(values) {
  const notes = [];
  const urls = [];
  for (const v of values) {
    for (const part of String(v ?? '').split(/[;,|\s]+/)) {
      const u = part.trim();
      if (!u) continue;
      if (!/^https?:\/\//i.test(u)) { notes.push(['image-not-url', u]); continue; }
      let path = u;
      try { path = new URL(u).pathname; } catch { notes.push(['image-not-url', u]); continue; }
      if (/\.[a-z0-9]{2,5}$/i.test(path) && !IMAGE_TYPES.test(path)) { notes.push(['image-format', u]); continue; }
      if (!urls.includes(u)) urls.push(u);
    }
  }
  if (urls.length > LIMITS.images) notes.push(['images-capped', String(urls.length)]);
  return { urls: urls.slice(0, LIMITS.images), notes };
}

// Weights go to Wix in pounds. Ounces, grams and kilograms are converted; anything else is refused.
export function toPounds(raw) {
  const m = /^\D{0,12}?(\d+(?:\.\d+)?)\s*(oz|ounces?|lbs?|pounds?|kg|kilograms?|g|grams?)?\.?\s*$/i.exec(String(raw).trim());
  if (!m) return null;
  const n = Number(m[1]);
  const unit = (m[2] || 'lb').toLowerCase();
  const factor = /^(oz|ounce)/.test(unit) ? 1 / 16 : /^(kg|kilogram)/.test(unit) ? 2.20462 : /^g/.test(unit) ? 1 / 453.592 : 1;
  return { lb: Math.round(n * factor * 1000) / 1000, converted: factor !== 1 };
}

export const MESSAGES = {
  'no-name': ['error', 'No product name, so the row was left out.'],
  'no-price': ['error', 'No usable price (retail or wholesale), so the row was left out.'],
  'price-too-long': ['error', 'Price has more than 9 digits, which Wix rejects; the row was left out.'],
  'sku-too-long': ['error', 'SKU is longer than 40 characters, which Wix rejects; the row was left out so orders still match the supplier.'],
  'duplicate-sku': ['error', 'Same SKU as an earlier row; Wix needs SKUs to be unique, so this copy was left out.'],
  'name-shortened': ['fix', 'Name was longer than 80 characters: shortened at a word, full name kept at the top of the description.'],
  'description-shortened': ['fix', 'Description was longer than 8,000 characters: shortened at a sentence.'],
  'html-cleaned': ['fix', 'Description had scripts, frames or click handlers: removed, the text kept.'],
  'images-capped': ['fix', 'More than 15 images: the first 15 were kept, the rest left out.'],
  'image-format': ['fix', 'Image was not .jpg, .png or .gif (the formats Wix imports): left out.'],
  'image-not-url': ['warn', 'Image was a file name, not a web address: Wix imports images only from URLs, so it needs uploading.'],
  'no-images': ['warn', 'No usable image: the product imports without a picture.'],
  'no-sku': ['warn', 'No SKU: the product imports, but supplier orders cannot be matched to it automatically.'],
  'sku-characters': ['warn', "SKU has characters other than letters and digits; Wix's guide asks for letters or digits, so check it on the first test import."],
  'isbn-checksum': ['warn', 'ISBN check digit does not add up: check it against the book.'],
  'priced-by-markup': ['note', 'No retail price in the file: price set from wholesale x markup.'],
  'retail-below-cost': ['warn', 'Retail price is below wholesale cost.'],
  'weight-converted': ['fix', 'Weight was in ounces, grams or kilograms: converted to pounds.'],
  'weight-unreadable': ['warn', 'Weight was not a number: left blank, so weight-based shipping cannot use it.'],
};

export function convert(text, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const { header, records } = readTable(text);
  const map = { ...guessMapping(header), ...(opts.mapping || {}) };
  const issues = [];
  const note = (rec, code, detail = '') => issues.push({ line: rec.__line, sku: map.sku ? rec[map.sku] || '' : '', code, level: MESSAGES[code][0], detail });
  const seenSku = new Set();
  const seenHandle = new Set();
  const out = [];
  const get = (rec, f) => (map[f] ? rec[map[f]] ?? '' : '');

  for (const rec of records) {
    const fullName = get(rec, 'name').replace(/\s+/g, ' ').trim();
    if (!fullName) { note(rec, 'no-name'); continue; }
    const sku = get(rec, 'sku').trim();
    if (sku.length > LIMITS.sku) { note(rec, 'sku-too-long', sku); continue; }
    if (sku && seenSku.has(sku.toLowerCase())) { note(rec, 'duplicate-sku', sku); continue; }

    const cost = money(get(rec, 'cost'));
    const retail = o.useRetail ? money(get(rec, 'retail')) : null;
    let price = retail;
    if (price == null || price === 0) {
      if (cost == null || cost === 0) { note(rec, 'no-price'); continue; }
      price = Math.round(cost * o.markup * 100) / 100;
      note(rec, 'priced-by-markup');
    }
    if (!digitsOk(price, 2) || (cost != null && !digitsOk(cost, 2))) { note(rec, 'price-too-long', String(price)); continue; }
    if (cost != null && retail != null && retail < cost) note(rec, 'retail-below-cost', `${retail} < ${cost}`);

    if (sku) seenSku.add(sku.toLowerCase());
    else note(rec, 'no-sku');
    if (sku && !/^[A-Za-z0-9]+$/.test(sku)) note(rec, 'sku-characters', sku);

    const name = shortenName(fullName);
    let { text: description, cleaned } = cleanDescription(get(rec, 'description'));
    if (cleaned) note(rec, 'html-cleaned');
    if (name !== fullName) {
      note(rec, 'name-shortened', fullName);
      description = /<[a-z][^>]*>/i.test(description) ? `<p>${fullName}</p>${description}` : `${fullName}\n\n${description}`.trim();
    }
    const shortDesc = shortenDescription(description);
    if (shortDesc !== description) note(rec, 'description-shortened');

    const imgs = collectImages((map.images || []).map((h) => rec[h]));
    for (const [code, detail] of imgs.notes) note(rec, code, detail);
    if (!imgs.urls.length) note(rec, 'no-images');

    const cats = String(get(rec, 'category')).split(/[;|]/).map((c) => c.split(/\s*[>\/]\s*/).pop().replace(/;/g, '').trim()).filter(Boolean);
    const collections = [...new Set([o.collection, ...cats].filter((c) => c && c.toLowerCase() !== 'all products'))];

    let weight = '';
    const wRaw = get(rec, 'weight');
    if (wRaw !== '') {
      const w = toPounds(wRaw);
      if (w && digitsOk(w.lb, 3)) {
        weight = String(w.lb);
        if (w.converted) note(rec, 'weight-converted', wRaw);
      } else note(rec, 'weight-unreadable', wRaw);
    }

    const qtyRaw = get(rec, 'qty');
    const qty = qtyRaw === '' ? null : Number(qtyRaw);
    let inventory = 'InStock';
    if (qty != null && Number.isFinite(qty)) {
      if (o.inventory === 'number') inventory = String(Math.max(0, Math.floor(qty)));
      else inventory = qty > 0 ? 'InStock' : 'OutOfStock';
    }

    const isbn = get(rec, 'isbn').trim();
    if (isbn && !isbnValid(isbn)) note(rec, 'isbn-checksum', isbn);
    const facts = [
      isbn && `ISBN ${isbn}`,
      get(rec, 'upc').trim() && `UPC ${get(rec, 'upc').trim()}`,
      get(rec, 'brand').trim() && `Made by ${get(rec, 'brand').trim()}`,
      sku && `Supplier item ${sku}`,
    ].filter(Boolean);

    let handle = o.handlePrefix + (slug(sku) || slug(name)).slice(0, 40);
    for (let n = 2; seenHandle.has(handle); n++) handle = `${o.handlePrefix}${(slug(sku) || slug(name)).slice(0, 36)}-${n}`;
    seenHandle.add(handle);

    out.push({
      handleId: handle,
      fieldType: 'Product',
      name,
      description: shortDesc,
      productImageUrl: imgs.urls.join(';'),
      collection: collections.join(';'),
      sku,
      ribbon: o.ribbon.slice(0, LIMITS.ribbon),
      price: price.toFixed(2),
      visible: 'TRUE',
      inventory,
      weight,
      cost: cost != null ? cost.toFixed(2) : '',
      additionalInfoTitle1: facts.length ? o.infoTitle.slice(0, LIMITS.infoTitle) : '',
      additionalInfoDescription1: facts.join('; ').slice(0, LIMITS.infoDescription),
    });
  }

  const columns = opts.templateHeader?.length ? opts.templateHeader : WIX_HEADER;
  const missing = REQUIRED_COLUMNS.filter((c) => !columns.includes(c));
  if (missing.length) throw new Error(`Template header is missing ${missing.join(', ')}`);
  const files = [];
  for (let i = 0; i < out.length; i += LIMITS.rowsPerFile) {
    const chunk = out.slice(i, i + LIMITS.rowsPerFile);
    files.push({
      name: `wix-products-part-${files.length + 1}.csv`,
      rows: chunk.length,
      csv: toCsv([columns, ...chunk.map((r) => columns.map((c) => r[c] ?? ''))]),
    });
  }
  const counts = {};
  for (const i of issues) counts[i.code] = (counts[i.code] || 0) + 1;
  return {
    mapping: map,
    inputRows: records.length,
    written: out.length,
    skipped: records.length - out.length,
    files,
    issues,
    counts,
    products: out,
  };
}

// Independent check of a finished Wix row against the import rules. Returns a list of problems.
export function checkWixRow(r) {
  const p = [];
  if (!r.handleId) p.push('handleId missing');
  if (r.fieldType !== 'Product' && r.fieldType !== 'Variant') p.push('fieldType must be Product or Variant');
  if (r.fieldType === 'Product') {
    if (!r.name) p.push('name missing');
    if ((r.name || '').length > LIMITS.name) p.push('name over 80');
    if (!/^\d+(\.\d{1,2})?$/.test(r.price || '')) p.push('price not a plain number with 2 decimals');
    else if (!digitsOk(Number(r.price), 2)) p.push('price over 9 digits');
  }
  if ((r.description || '').length > LIMITS.description) p.push('description over 8000');
  const imgs = (r.productImageUrl || '').split(';').filter(Boolean);
  if (imgs.length > LIMITS.images) p.push('more than 15 images');
  if (/;\s/.test(r.productImageUrl || '')) p.push('space after image separator');
  if (imgs.some((u) => !/^https?:\/\//.test(u))) p.push('image is not a URL');
  if (/(^|;)all products(;|$)/i.test(r.collection || '')) p.push('collection includes All products');
  if ((r.sku || '').length > LIMITS.sku) p.push('sku over 40');
  if ((r.ribbon || '').length > LIMITS.ribbon) p.push('ribbon over 20');
  if (r.visible && !['TRUE', 'FALSE'].includes(r.visible)) p.push('visible must be TRUE or FALSE');
  if (r.inventory && !/^(InStock|OutOfStock|\d+)$/.test(r.inventory)) p.push('inventory must be InStock, OutOfStock or a number');
  if (r.weight && !/^\d+(\.\d{1,3})?$/.test(r.weight)) p.push('weight not a number with up to 3 decimals');
  if (r.cost && !/^\d+(\.\d{1,2})?$/.test(r.cost)) p.push('cost not a number with 2 decimals');
  if ((r.additionalInfoTitle1 || '').length > LIMITS.infoTitle) p.push('info title over 50');
  if (r.additionalInfoDescription1 && !r.additionalInfoTitle1) p.push('info description without a title');
  return p;
}
