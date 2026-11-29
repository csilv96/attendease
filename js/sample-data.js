// Demo data only (made-up student, no real records - FERPA).
// Each letter is one class meeting: P = Present, L = Late, A = Absent, E = Excused.
const CODES = { P: 'Present', L: 'Late', A: 'Absent', E: 'Excused' };

function meetings(pattern, firstDate, daysOfWeek) {
  const out = [];
  const d = new Date(`${firstDate}T12:00:00Z`);
  while (out.length < pattern.length) {
    if (daysOfWeek.includes(d.getUTCDay())) {
      out.push({ date: d.toISOString().slice(0, 10), status: CODES[pattern[out.length]] });
    }
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

export const student = { name: 'Jordan Rivera (demo student)', term: 'Fall 2026' };

export const courses = [
  {
    code: 'CIS 4526', title: 'IT Project Management', schedule: 'Mon/Wed 6:00 PM',
    sessions: meetings('PPPPLPPPAPPPEPPPLPPP', '2026-09-14', [1, 3]),
  },
  {
    code: 'COP 3530', title: 'Data Structures', schedule: 'Tue/Thu 10:00 AM',
    sessions: meetings('PPAPPPAPLAPPAPPAPAPP', '2026-09-15', [2, 4]),
  },
  {
    code: 'STA 2023', title: 'Statistics', schedule: 'Fri 1:00 PM',
    sessions: meetings('PPPPPAPEPPPP', '2026-09-04', [5]),
  },
  {
    code: 'ENC 3250', title: 'Professional Writing', schedule: 'Mon 3:00 PM, starts Dec 7',
    sessions: [],
  },
];
