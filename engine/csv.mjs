// RFC 4180 CSV reading and writing, with the quirks supplier files tend to have:
// a byte-order mark, CRLF or LF line ends, quoted fields with commas, quotes and line breaks.

export function parseCsv(text) {
  const s = String(text ?? '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (quoted) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i += 2; continue; }
        quoted = false; i++; continue;
      }
      field += c; i++; continue;
    }
    if (c === '"' && field === '') { quoted = true; i++; continue; }
    if (c === ',') { row.push(field); field = ''; i++; continue; }
    if (c === '\r' || c === '\n') {
      row.push(field); rows.push(row); row = []; field = '';
      i += c === '\r' && s[i + 1] === '\n' ? 2 : 1;
      continue;
    }
    field += c; i++;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  // Drop fully empty lines (a trailing newline, blank rows in exports).
  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

const needsQuotes = (v) => /[",\r\n]/.test(v) || /^\s|\s$/.test(v);
export const csvField = (v) => {
  const t = v == null ? '' : String(v);
  return needsQuotes(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

export function toCsv(rows) {
  return rows.map((r) => r.map(csvField).join(',')).join('\r\n') + '\r\n';
}

// First row is the header; returns { header, records } with records as plain objects.
export function readTable(text) {
  const rows = parseCsv(text);
  if (!rows.length) return { header: [], records: [] };
  const header = rows[0].map((h) => h.trim());
  const records = rows.slice(1).map((r, idx) => {
    const o = { __line: idx + 2 };
    header.forEach((h, j) => { o[h] = (r[j] ?? '').trim(); });
    return o;
  });
  return { header, records };
}
