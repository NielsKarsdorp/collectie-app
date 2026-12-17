// Run with: node csv.test.mjs
import assert from 'node:assert/strict';
import { parseCsv, normalize } from './csv.js';

// Semicolon, quoted delimiter, doubled quote, short row, BOM, CRLF, blank lines.
assert.deepEqual(
  parseCsv('﻿titel;auteur;isbn\r\nDune;Frank Herbert;123\r\n"Ik; Claudius";"Robert ""R."" Graves"\r\n\r\n'),
  {
    columns: ['titel', 'auteur', 'isbn'],
    rows: [['Dune', 'Frank Herbert', '123'], ['Ik; Claudius', 'Robert "R." Graves', '']],
  });

// Comma delimiter and a line break inside a quoted field.
assert.deepEqual(
  parseCsv('naam,omschrijving\nNS 1700,"loc\nblauw"'),
  { columns: ['naam', 'omschrijving'], rows: [['NS 1700', 'loc\nblauw']] });

// Tab delimiter, comma inside a value does not win.
assert.deepEqual(parseCsv('a\tb\nx, y\tz').rows, [['x, y', 'z']]);

assert.equal(parseCsv('').columns.length, 0);
assert.equal(normalize('Émile Zolà'), 'emile zola');

console.log('csv tests passed');
