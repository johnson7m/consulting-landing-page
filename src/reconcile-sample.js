import { compare, summarize } from '../apps/reconcile/src/compare.ts';

const root = document.querySelector('#comparison');
const advance = root.querySelector('#advance');
const placement = root.querySelector('[value="placement"]');
const job = root.querySelector('[value="job"]');
let corrected = false;

function renderRows(selector, rows, keyColumn) {
  const body = root.querySelector(selector);
  body.replaceChildren();
  for (const row of rows) {
    const tr = body.insertRow();
    row.forEach((value, i) => {
      const cell = tr.insertCell();
      cell.textContent = value || 'Missing';
      if (i === keyColumn) cell.className = 'match-key';
    });
  }
}

function render() {
  const left = [['J-41', 'P-17', '07:00'], ['J-41', 'P-18', '07:00']];
  const right = [['J-41', 'W-71', 'P-17', '07:00'], ['J-41', 'W-72', corrected ? 'P-18' : '', '07:00']];
  const a = job.checked ? 0 : 1;
  const b = job.checked ? 0 : 2;
  renderRows('#agency', left, a);
  renderRows('#client', right, b);
  const map = key => row => ({ key: row[key], values: [row.at(-1)] });
  const report = summarize(compare(left.map(map(a)), right.map(map(b))));
  const { unchangedPairs, ambiguousGroups } = report.counts;
  const outcome = ambiguousGroups ? [
    'One ambiguous group. No verified pairs.',
    'Both sides repeat J-41. Joining on this number would give four possible pairings. Check the placement references instead.',
    'Compare by placement reference',
  ] : report.hasExceptions ? [
    unchangedPairs + ' matched pair. Two records need review.',
    'P-17 matches W-71. P-18 has no matching reference and W-72 has none recorded. Ask the order owner. For this exercise, assume they confirm W-72 belongs to P-18.',
    'Add the confirmed reference and rerun',
  ] : [
    unchangedPairs + ' matched pairs. Both start times agree.',
    'P-17 matches W-71 and P-18 matches W-72. Both sides now account for two records. This verifies the selected values only.',
    'Try the job number again',
  ];
  root.querySelector('#verdict').textContent = outcome[0];
  root.querySelector('#evidence').textContent = outcome[1];
  advance.textContent = outcome[2];
  root.querySelector('#summary').textContent = JSON.stringify(report, null, 2);
  root.querySelector('#briefing').textContent = ambiguousGroups
    ? 'Both systems contain repeated identifiers. Ask the team to check for a more specific reference before matching.'
    : report.hasExceptions
      ? 'One client order lacks a reference. Ask the order owner to confirm it before closeout.'
      : 'All selected start times agree. Any required approvals still need to be checked separately.';
}

advance.addEventListener('click', () => {
  if (job.checked) placement.checked = true;
  else if (!corrected) corrected = true;
  else job.checked = true;
  render();
});
root.querySelector('#reset').addEventListener('click', () => {
  corrected = false;
  job.checked = true;
  render();
});
root.addEventListener('change', render);
render();
root.hidden = false;
