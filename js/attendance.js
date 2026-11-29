// US-12: attendance summary logic (pure functions, unit-tested in GitHub Actions).
// Attendance % = (Present + Late) / (Sessions held - Excused), rounded to a whole number.

export const STATUSES = ['Present', 'Late', 'Absent', 'Excused'];
export const AT_RISK_THRESHOLD = 80;

export function countStatuses(sessions) {
  const counts = { Present: 0, Late: 0, Absent: 0, Excused: 0 };
  for (const s of sessions) {
    if (!STATUSES.includes(s.status)) {
      throw new Error(`Unknown attendance status: ${s.status}`);
    }
    counts[s.status] += 1;
  }
  return counts;
}

export function attendancePercentage(counts) {
  const countable = counts.Present + counts.Late + counts.Absent;
  if (countable === 0) return null; // "No sessions yet"
  return Math.round(((counts.Present + counts.Late) / countable) * 100);
}

export function isAtRisk(percentage) {
  return percentage !== null && percentage < AT_RISK_THRESHOLD;
}

export function summarizeCourse(course) {
  const counts = countStatuses(course.sessions);
  const percentage = attendancePercentage(counts);
  return {
    code: course.code,
    title: course.title,
    schedule: course.schedule,
    held: course.sessions.length,
    counts,
    percentage,
    atRisk: isAtRisk(percentage),
    missed: course.sessions.filter((s) => s.status === 'Absent').map((s) => s.date),
  };
}

export function summarizeStudent(courses) {
  const summaries = courses.map(summarizeCourse);
  const total = summaries.reduce(
    (acc, c) => {
      for (const k of STATUSES) acc[k] += c.counts[k];
      return acc;
    },
    { Present: 0, Late: 0, Absent: 0, Excused: 0 }
  );
  return { courses: summaries, overall: attendancePercentage(total) };
}
