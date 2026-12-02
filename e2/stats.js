const round2 = (n) => Number(n.toFixed(2));

export function averageBy(records, key) {
  const groups = records.reduce((acc, r) => {
    const g = (acc[r[key]] ??= { sum: 0, count: 0 });
    g.sum += r.grade;
    g.count++;
    return acc;
  }, {});
  return Object.fromEntries(
    Object.entries(groups).map(([k, { sum, count }]) => [k, round2(sum / count)])
  );
}

export function topN(records, n = 3) {
  return Object.entries(averageBy(records, "student"))
    .toSorted(([, a], [, b]) => b - a)
    .slice(0, n)
    .map(([name, avg]) => `${name} (${avg})`);
}

export function coursesOf(records, student) {
  const courses = new Set(
    records.filter((r) => r.student === student).map((r) => r.course)
  );
  return [...courses].toSorted();
}

export function failing(records, { min = 5 } = {}) {
  return records
    .filter(({ grade }) => grade <= min)
    .map(({ student, course }) => `${student} - ${course}`);
}

export function makeIdGenerator(prefix, start = 1) {
  let n = start;
  return () => `${prefix}-${String(n++).padStart(3, "0")}`;
}
