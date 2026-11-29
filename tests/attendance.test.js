// US-12 acceptance criteria as unit tests. Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  countStatuses, attendancePercentage, isAtRisk, summarizeCourse, summarizeStudent,
} from '../js/attendance.js';
import { courses } from '../js/sample-data.js';

const s = (...codes) => codes.map((status) => ({ date: '2026-10-01', status }));

test('percentage = (Present + Late) / (Sessions - Excused), rounded', () => {
  const counts = countStatuses(s('Present', 'Present', 'Late', 'Absent', 'Excused'));
  assert.equal(attendancePercentage(counts), 75); // 3 / 4
});

test('excused sessions are left out of the total', () => {
  const counts = countStatuses(s('Present', 'Excused', 'Excused'));
  assert.equal(attendancePercentage(counts), 100);
});

test('no sessions yet gives null (shown as "No sessions yet")', () => {
  assert.equal(attendancePercentage(countStatuses([])), null);
  assert.equal(attendancePercentage(countStatuses(s('Excused'))), null);
});

test('courses under 80% are flagged; exactly 80% is not', () => {
  assert.equal(isAtRisk(79), true);
  assert.equal(isAtRisk(80), false);
  assert.equal(isAtRisk(null), false);
});

test('an unknown status is rejected', () => {
  assert.throws(() => countStatuses(s('Sleeping')), /Unknown attendance status/);
});

test('demo data produces the expected course summaries', () => {
  const byCode = Object.fromEntries(courses.map((c) => [c.code, summarizeCourse(c)]));
  assert.equal(byCode['CIS 4526'].percentage, 95);
  assert.equal(byCode['COP 3530'].percentage, 70);
  assert.equal(byCode['COP 3530'].atRisk, true);
  assert.equal(byCode['STA 2023'].percentage, 91);
  assert.equal(byCode['ENC 3250'].percentage, null);
  assert.equal(summarizeStudent(courses).overall, 84);
});
