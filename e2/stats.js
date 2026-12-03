// E2 (Lecture 2): array methods, destructuring, closures. No for loops!

export const averageBy = (records, key) => {
  const totals = records.reduce((totals, record) => {
    const label = record[key];
    if (!totals[label]) {
      totals[label] = { sum: 0, count: 0 };
    }

    const group = totals[label];
    group.sum += record.grade;
    group.count += 1;
    return totals;
  }, Object.create(null));

  const averages = Object.entries(totals).map(([label, { sum, count }]) => {
    const average = sum / count;
    return [label, Number(average.toFixed(2))];
  });
  return Object.fromEntries(averages);
};

export const topN = (records, n = 3) => {
  const studentAverages = averageBy(records, "student");
  return Object.entries(studentAverages)
    .toSorted(([, firstGrade], [, secondGrade]) => secondGrade - firstGrade)
    .slice(0, n)
    .map(([student, average]) => `${student} (${average})`);
};

export const coursesOf = (records, student) => {
  const courses = records
    .filter(({ student: name }) => name === student)
    .map(({ course }) => course);
  return [...new Set(courses)].toSorted();
};

export const failing = (records, { min = 5 } = {}) => {
  return records
    .filter(({ grade }) => grade <= min)
    .map(({ student, course }) => `${student} - ${course}`);
};

export function makeIdGenerator(prefix, start = 1) {
  let next = start;
  return () => {
    const id = `${prefix}-${String(next).padStart(3, "0")}`;
    next += 1;
    return id;
  };
}
