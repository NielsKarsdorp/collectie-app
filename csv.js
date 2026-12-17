// Parses CSV text into { columns, rows }. The first line holds the column names.
// The delimiter (; , or tab) is taken from whichever occurs most in the first line.
export function parseCsv(text) {
  text = text.replace(/^﻿/, '');
  const firstLine = text.split(/\r?\n/, 1)[0];
  const delimiter = [';', ',', '\t']
    .map(d => [d, firstLine.split(d).length])
    .sort((a, b) => b[1] - a[1])[0][0];

  const records = [];
  let record = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === delimiter) { record.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      record.push(field); records.push(record); record = []; field = '';
    } else field += c;
  }
  record.push(field);
  records.push(record);

  const nonEmpty = records.filter(r => r.some(f => f.trim() !== ''));
  const columns = (nonEmpty.shift() ?? []).map(c => c.trim());
  const rows = nonEmpty.map(r => columns.map((_, i) => r[i] ?? ''));
  return { columns, rows };
}

// Lowercases and strips accents, so "e" also finds "é".
export function normalize(s) {
  return s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}
