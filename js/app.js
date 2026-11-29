import { summarizeStudent, AT_RISK_THRESHOLD } from './attendance.js';
import { student, courses } from './sample-data.js';

const fmtDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

function courseCard(c) {
  const pct = c.percentage;
  const state = pct === null ? 'empty' : c.atRisk ? 'risk' : 'ok';
  const pctText = pct === null ? 'No sessions yet' : `${pct}%`;
  const missed = c.missed.length
    ? `<details><summary>Missed ${c.missed.length} ${c.missed.length === 1 ? 'class' : 'classes'}</summary><p>${c.missed.map(fmtDate).join(', ')}</p></details>`
    : '<p class="muted">No absences</p>';
  return `
  <article class="card ${state}" aria-labelledby="${c.code.replace(' ', '')}-title">
    <header>
      <div>
        <h2 id="${c.code.replace(' ', '')}-title">${c.code} <span>${c.title}</span></h2>
        <p class="muted">${c.schedule}</p>
      </div>
      <p class="pct" aria-label="Attendance ${pctText}">${pctText}</p>
    </header>
    ${pct === null ? '' : `<div class="bar" role="img" aria-label="${pct} percent attended"><span style="width:${pct}%"></span><i style="left:${AT_RISK_THRESHOLD}%" title="${AT_RISK_THRESHOLD}% minimum"></i></div>`}
    ${c.atRisk ? `<p class="warn" role="alert">Below ${AT_RISK_THRESHOLD}%. Talk to your instructor or advisor.</p>` : ''}
    <dl class="counts">
      <div><dt>Present</dt><dd>${c.counts.Present}</dd></div>
      <div><dt>Late</dt><dd>${c.counts.Late}</dd></div>
      <div><dt>Absent</dt><dd>${c.counts.Absent}</dd></div>
      <div><dt>Excused</dt><dd>${c.counts.Excused}</dd></div>
    </dl>
    ${pct === null ? '' : missed}
  </article>`;
}

function render() {
  const summary = summarizeStudent(courses);
  document.getElementById('student').textContent = `${student.name} · ${student.term}`;
  document.getElementById('overall').textContent = summary.overall === null ? '—' : `${summary.overall}%`;
  const risky = summary.courses.filter((c) => c.atRisk).length;
  document.getElementById('overall-note').textContent =
    risky === 0 ? 'All courses at or above 80%' : `${risky} course${risky > 1 ? 's' : ''} below 80%`;
  document.getElementById('courses').innerHTML = summary.courses.map(courseCard).join('');
}

async function buildInfo() {
  const el = document.getElementById('build');
  try {
    const res = await fetch('build.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('no build info');
    const b = await res.json();
    el.textContent = `Deployed by GitHub Actions · run #${b.run} · commit ${b.sha.slice(0, 7)} · ${b.time}`;
  } catch {
    el.textContent = 'Local preview (build info appears after GitHub Actions deploys this page)';
  }
}

render();
buildInfo();
