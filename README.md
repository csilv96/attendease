# AttendEase: CI/CD demo for US-12

CIS4526 Scrum project, Sprint 2.

> **US-12:** As a student, I want to view my attendance summary and percentage for each course so that I know where I stand.

This repo is the DevOps part of the project. The workflow is:

**User Story → Sprint → Code → Git Commit → GitHub → GitHub Actions → GitHub Pages**

- `js/attendance.js` holds the US-12 logic. Attendance % = (Present + Late) / (Sessions held − Excused).
- `tests/attendance.test.js` turns the US-12 acceptance criteria into 6 unit tests.
- `.github/workflows/ci-cd.yml` runs the tests on every push and pull request. When a push to `main` passes, it deploys the site to GitHub Pages.
- The page footer shows the GitHub Actions run number and commit, which proves the deployed page came from the pipeline.

All data is made up. There are no real student records.

## Run it locally

```bash
npm test                      # runs the 6 unit tests (Node 20+)
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy it (about 10 minutes)

1. Create a **public** GitHub repo named `attendease`, with no README.
2. Push the code:

   ```bash
   git init
   git add .
   git commit -m "Implemented US-12 Attendance Summary"
   git branch -M main
   git remote add origin https://github.com/<your-username>/attendease.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages → Build and deployment → Source** and pick **GitHub Actions**.
4. Open the **Actions** tab. If the first run failed because Pages was not on yet, click **Re-run all jobs**.
5. When the run is green, the site is live at `https://<your-username>.github.io/attendease/`.

## Show CI catching a bug (optional, good for the presentation)

1. Create a branch: `git checkout -b feature/US-12-rounding`.
2. In `js/attendance.js`, change `Math.round` to `Math.floor`, then commit and push.
3. Open a pull request. The **Run unit tests** job turns red, and nothing is deployed.
4. Change it back and push again. The job turns green, and the merge deploys.

## Screenshots for the report

- [ ] US-12 in the Sprint 2 section of Asana
- [ ] The GitHub repository home page
- [ ] The commit "Implemented US-12 Attendance Summary" (Commits page)
- [ ] The GitHub Actions run with test → build → deploy all green
- [ ] The live page on GitHub Pages, with the footer showing the run number and commit
