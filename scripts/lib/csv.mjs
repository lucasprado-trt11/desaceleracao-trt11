/** Leitor mínimo de CSV (aspas, vírgulas e quebras de linha dentro de campos). */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let f = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') {
      row.push(f);
      f = '';
    } else if (c === '\n') {
      row.push(f);
      rows.push(row);
      row = [];
      f = '';
    } else if (c !== '\r') f += c;
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  const [h, ...r] = rows;
  const head = h.map((k) => k.replace(/^﻿/, '').trim());
  return r.filter((x) => x.length > 1).map((x) => Object.fromEntries(head.map((k, i) => [k, (x[i] ?? '').trim()])));
}
