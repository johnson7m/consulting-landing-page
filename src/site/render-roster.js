import { paths, roster } from './roster.js';

// Static HTML includes all evidence and a drawing even when scripts are unavailable.
export function renderRoster(html) {
  const { lines, values, visualIndex } = roster();
  const corrected = roster(true).values;
  const curves = lines.map((mismatch, i) => paths(i, mismatch, lines.length));
  const [{ left, right, y, m }] = curves.splice(visualIndex, 1);
  const art = `<svg viewBox="0 0 548 390" fill="none" stroke="currentColor" stroke-width="1.08"
      stroke-linecap="round" aria-hidden="true" focusable="false">
    <path d="${curves.map(pair => pair.left + pair.right).join('')}"/>
    <g class="discrepancy">
      <path d="${left}"/><path id="moving-line" d="${right}"/>
      <g class="markers">
        <line x1="244" y1="${y}" x2="300" y2="${m}" stroke-dasharray="3 4" stroke-width="1.3"/>
        <circle cx="244" cy="${y}" r="4.8"/><circle cx="300" cy="${m}" r="4.8"/>
      </g>
    </g>
  </svg>`;
  return html.replace('<!-- roster:art -->', art)
    .replace(/<!-- roster:(\w+) -->/g, (_, key) => {
      // Size the controls to both states so the page stays still on correction.
      const active = `<span data-roster="${key}">${values[key]}</span>`;
      if (values[key] === corrected[key]) return active;
      return `<span class="stable-value">${active}<span aria-hidden="true">${values[key]}</span><span aria-hidden="true">${corrected[key]}</span></span>`;
    });
}
