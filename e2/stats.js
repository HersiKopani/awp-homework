
// E2 (Lecture 2): array methods, destructuring, closures. No for loops!

export const averageBy = (records, key) => {
  const grouped = records.reduce((acc, record) => {
    const group = record[key];
    const entry = acc[group] ?? { sum: 0, count: 0 };
    entry.sum += record.grade;
    entry.count += 1;
    acc[group] = entry;
    return acc;
  }, {});

  return Object.fromEntries(
    Object.entries(grouped).map(([group, { sum, count }]) => [
      group,
      Number((sum / count).toFixed(2)),
    ])
  );
};

export const topN = (records, n = 3) =>
  Object.entries(averageBy(records, "student"))
    .toSorted(([, a], [, b]) => b - a)
    .slice(0, n)
    .map(([student, avg]) => `${student} (${avg})`);

export const coursesOf = (records, student) =>
  [
    ...new Set(
      records.filter((r) => r.student === student).map((r) => r.course)
    ),
  ].toSorted();

export const failing = (records, { min = 5 } = {}) =>
  records
    .filter(({ grade }) => grade <= min)
    .map(({ student, course }) => `${student} - ${course}`);

export function makeIdGenerator(prefix, start = 1) {
  let current = start;
  return () => `${prefix}-${String(current++).padStart(3, "0")}`;
}

