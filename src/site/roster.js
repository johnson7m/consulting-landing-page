import { compare, summarize } from '../../apps/reconcile/src/compare.ts';

const assignment = 'P-18';
const visualIndex = 10;

// Both exports represent the same cutoff. Deliberately put P-18 in different source rows.
export function roster(corrected = false) {
  const agency = Array.from({ length: 24 }, (_, i) => ({
    key: 'P-' + (i + 12), values: [i % 4 === 0 ? 'Ended' : 'Active'],
  }));
  const client = [...agency.slice(-5), ...agency.slice(0, -5)];
  const ended = { key: assignment, values: ['Ended'] };
  client[11] = ended;
  if (corrected) agency[6] = ended;

  const results = compare(agency, client);
  const { counts, hasExceptions } = summarize(results);
  const focus = results.find(row => agency[row.left[0] - 1].key === assignment);
  const lineOrder = results.filter(row => row !== focus);
  lineOrder.splice(visualIndex, 0, focus);
  const aligned = counts.unchangedPairs + ' of ' + counts.leftRows + ' aligned';
  const status = hasExceptions ? counts.changedPairs + ' mismatch' : aligned;
  return {
    lines: lineOrder.map(row => row.kind === 'changed'),
    visualIndex,
    hasExceptions,
    values: {
      total: counts.leftRows, assignment,
      agencyRow: String(focus.left[0]).padStart(2, '0'),
      clientRow: String(focus.right[0]).padStart(2, '0'),
      agencyStatus: agency[focus.left[0] - 1].values[0],
      clientStatus: client[focus.right[0] - 1].values[0],
      status,
      title: hasExceptions ? 'One assignment. Two\u00a0different answers.' : 'Both records now agree.',
      step: hasExceptions ? 'Next check' : 'Check complete',
      detail: hasExceptions
        ? 'The account lead confirms the end date, then the agency corrects its export.'
        : 'The corrected agency export matches the client’s record. ' + aligned + '.',
      action: hasExceptions ? 'Run corrected sample' : 'Reset example',
    },
  };
}

export function paths(index, mismatch, length) {
  const n = index / (length - 1);
  const y = 53 + index * 12.25;
  const a = 124 + 105 * n + 33 * Math.sin(2.15 * Math.PI * n);
  const b = 65 + 228 * n + 46 * Math.sin(2 * Math.PI * n);
  const m = mismatch ? y - 54 : y;
  const curve = (x, y, ...points) => 'M' + x + ' ' + Number(y.toFixed(2)) + 'C' +
    points.map(value => Number(value.toFixed(2))).join(' ');
  return {
    left: curve(0, a, 115 + 31*n, a - 177 + 361*n, 107 + 86*n, y, 244, y),
    right: curve(300, m, 412 + 88*n, m, 388 + 64*n, b + 195 - 408*n, 548, b),
    y, m,
  };
}
