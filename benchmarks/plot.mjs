// Redraw both figures without running npm or modifying the sample data.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const { method, samples, inputs } = JSON.parse(readFileSync(new URL('results.json', import.meta.url)));
const fixed = value => Number(value.toFixed(2));
const number = value => value.toLocaleString('en-US');
const rowNames = { list: 'Discover skills', one: 'Install one', all: 'Install full pack' };

function save(name, title, description, height, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height}" viewBox="0 0 880 ${height}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${description}</desc>
<style>
text{font-family:Arial,Helvetica,sans-serif;font-size:20px;fill:#fff5df}
.meta,.value,.tick{font-family:ui-monospace,'Liberation Mono',monospace;font-size:15px}
.meta{letter-spacing:1.2px;fill:#ffb45f}.tick{fill:#c7b6a7}
.value{font-size:20px;font-weight:bold;text-anchor:end}
</style>
<rect x="1" y="1" width="878" height="${height - 2}" rx="19" fill="#100e0d" stroke="#44362b"/>
<path d="M30 56H850" stroke="#44362b"/>
${body}
</svg>
`;
  writeFileSync(new URL(name + '.svg', import.meta.url), svg);
}

function timingChart() {
  const maxTime = Math.max(...Object.values(samples).flat());
  const end = Math.ceil(maxTime / 400) * 400;
  const x = ms => fixed(214 + 488 * ms / end);
  const description = [];
  let body = `<text class="meta" x="30" y="36">LOCAL INSTALLER / WALL TIME</text>
<circle cx="506" cy="30" r="5" fill="#ffc18a"/>
<text class="tick" x="522" y="35">One run</text>
<path d="M638 22l8 8-8 8-8-8z" fill="#ff783c"/>
<text class="tick" x="655" y="35">Median of ${method.rounds} runs</text>`;
  for (let i = 0; i <= 4; i++) {
    const tick = end * i / 4;
    body += `
<path d="M${x(tick)} 81V245" stroke="#44362b" stroke-dasharray="3 5"/>
<text class="tick" text-anchor="middle" x="${x(tick)}" y="270">${tick / 1000} s</text>`;
  }
  for (const [i, id] of Object.keys(rowNames).entries()) {
    const values = samples[id].toSorted((a, b) => a - b);
    assert.equal(values.length, method.rounds);
    assert.equal(values.length % 2, 1);
    const median = values[Math.floor(values.length / 2)];
    const label = (Math.round(median) / 1000).toFixed(3) + ' s';
    description.push(rowNames[id] + ': ' + label);
    const y = 101 + i * 61;
    body += `
<text x="30" y="${y + 7}">${rowNames[id]}</text>
<text class="value" x="850" y="${y + 7}">${label}</text>
<path d="M214 ${y}H702" stroke="#44362b" stroke-width="2"/>
<path d="M${x(values[0])} ${y}H${x(values.at(-1))}" stroke="#c0794a" stroke-width="2"/>`;
    // Alternate the vertical offset for close observations. Only x encodes time.
    for (const [j, ms] of values.entries()) {
      if (j === Math.floor(values.length / 2)) continue;
      body += `
<circle cx="${x(ms)}" cy="${y + (j % 2 ? -8 : 8)}" r="5" fill="#ffc18a" stroke="#100e0d"/>`;
    }
    body += `
<path d="M${x(median)} ${y - 10}l10 10-10 10-10-10z" fill="#ff783c" stroke="#100e0d" stroke-width="2"/>`;
  }
  body += `
<text class="tick" x="30" y="311">npx --offline  /  Warm npm cache  /  Local source  /  Fresh projects</text>`;
  save('results', 'Installer wall time in seconds', 'Medians, warm cache, local source. ' + description.join('. '), 338, body);
}

function footprintChart() {
  const rows = Object.entries(inputs).sort((a, b) => b[1].bytes - a[1].bytes);
  const total = rows.reduce((sum, [, row]) => sum + row.bytes, 0);
  const end = Math.ceil(rows[0][1].bytes / 1000) * 1000;
  let body = `<defs><linearGradient id="heat"><stop stop-color="#c34c25"/><stop offset="1" stop-color="#ffb45f"/></linearGradient></defs>
<text class="meta" x="30" y="36">SKILL.MD / SOURCE BYTES</text>
<text class="value" x="850" y="37">${number(total)} B total</text>`;
  const description = [];
  for (const [i, [key, { bytes }]] of rows.entries()) {
    assert.match(key, /^[a-z-]+$/);
    assert.ok(Number.isSafeInteger(bytes) && bytes > 0);
    const y = 92 + i * 41;
    description.push(key + ': ' + bytes);
    body += `
<text x="30" y="${y + 6}">${key}</text>
<rect x="214" y="${y - 6}" width="488" height="12" rx="3" fill="#30231c"/>
<rect x="214" y="${y - 6}" width="${fixed(488 * bytes / end)}" height="12" rx="3" fill="url(#heat)"/>
<text class="value" x="850" y="${y + 6}">${number(bytes)} B</text>`;
  }
  body += `
<text class="tick" x="30" y="${100 + rows.length * 41}">Uncompressed files, including frontmatter. Not a token estimate.</text>`;
  save('footprint', 'Portable skill files in bytes', description.join('. ') + '. Total: ' + total + ' bytes.', 126 + rows.length * 41, body);
}

timingChart();
footprintChart();
