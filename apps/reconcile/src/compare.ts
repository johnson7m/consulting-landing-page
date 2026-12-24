// Input rows are already mapped. Positions are one-based data records, not physical CSV lines.
type Row = { key: string; values: string[] };
type Side = 'left' | 'right';
type Group = Record<Side, number[]>;
type Finding = Group & {
  kind: 'unchanged' | 'changed' | 'ambiguous' | 'leftOnly' | 'rightOnly' | 'missingKey';
  differences?: number[];
};

export function compare(left: Row[], right: Row[]): Finding[] {
  if (!Array.isArray(left) || !Array.isArray(right) || !left.length || !right.length) {
    throw new TypeError('Expected two nonempty lists of mapped records');
  }
  const width = left[0]?.values?.length;
  const groups = new Map<string, Group>();
  const findings: Finding[] = [];
  function index(rows: Row[], side: Side) {
    for (const [i, row] of rows.entries()) {
      if (!width || typeof row?.key !== 'string' || Object.keys(row).length !== 2 || !Array.isArray(row.values) ||
          row.values.length !== width || row.values.some(value => typeof value !== 'string')) {
        throw new TypeError('Expected text keys and equally sized lists of text values');
      }
      const record = i + 1;
      if (!row.key.trim()) {
        findings.push({ kind: 'missingKey', left: [], right: [], [side]: [record] });
        continue;
      }
      const group: Group = groups.get(row.key) ?? { left: [], right: [] };
      group[side].push(record);
      groups.set(row.key, group);
    }
  }
  index(left, 'left');
  index(right, 'right');
  for (const group of groups.values()) {
    const { left: a, right: b } = group;
    // Test uniqueness before testing absence: repeated, one-sided keys are ambiguous too.
    if (a.length > 1 || b.length > 1) findings.push({ ...group, kind: 'ambiguous' });
    else if (!a.length) findings.push({ ...group, kind: 'rightOnly' });
    else if (!b.length) findings.push({ ...group, kind: 'leftOnly' });
    else {
      const other = right[b[0] - 1].values;
      const differences = left[a[0] - 1].values.flatMap((value, i) => value === other[i] ? [] : [i + 1]);
      findings.push({ ...group, kind: differences.length ? 'changed' : 'unchanged', differences });
    }
  }
  return findings;
}

// Explicit allowlist. Never forward input strings, column names, or record positions to a model.
export function summarize(findings: Finding[]) {
  const counts = {
    leftRows: 0, rightRows: 0, unchangedPairs: 0, changedPairs: 0,
    leftOnly: 0, rightOnly: 0, ambiguousGroups: 0, ambiguousLeft: 0, ambiguousRight: 0,
    missingKeyLeft: 0, missingKeyRight: 0,
  };
  for (const { kind, left, right } of findings) {
    counts.leftRows += left.length;
    counts.rightRows += right.length;
    switch (kind) {
      case 'unchanged': counts.unchangedPairs++; break;
      case 'changed': counts.changedPairs++; break;
      case 'leftOnly': counts.leftOnly++; break;
      case 'rightOnly': counts.rightOnly++; break;
      case 'ambiguous':
        counts.ambiguousGroups++;
        counts.ambiguousLeft += left.length;
        counts.ambiguousRight += right.length;
        break;
      case 'missingKey':
        counts.missingKeyLeft += left.length;
        counts.missingKeyRight += right.length;
        break;
    }
  }
  return {
    schema: 'visiblegap.comparison.v1',
    matchRule: 'exact_unique_nonblank_text',
    counts,
    hasExceptions: counts.leftRows !== counts.unchangedPairs || counts.rightRows !== counts.unchangedPairs,
  };
}
