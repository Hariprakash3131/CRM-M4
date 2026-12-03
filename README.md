# HireIQ · M4 Aptitude test and proctoring (frontend)

**Owner:** Hari Prakash (frontend) · **Backend pair:** Vignesh

**Stack:** standard Vite + React project (created with `npm create vite@latest`, React template) · Vite 8 · React 19 · Tailwind CSS 4 (`@tailwindcss/vite`) · React Router 7 · Axios · Bootstrap Icons · Recharts 3 · MediaPipe (face detection in the browser) · oxlint

This is the M4 module from the HireIQ requirements (section 7, "M4 Aptitude test and proctoring"):
question bank, test builder, the candidate test page with camera / mic / screen-share checks, warnings and timer, the test report with violation timeline and clips, and the review screen. It also includes the two shared pieces Hari owns: the **timer** and the **media permission** component.

All demo data is fictional.

## Run it

```bash
npm install
cp .env.example .env      # VITE_USE_MOCK=true works with no backend
npm run dev               # http://localhost:5173
npm run build             # production build in dist/
npm run preview           # serve the production build
npm run lint              # check the code (oxlint)
```

Needs Node.js 20.19+ or 22.12+ (Vite 8).

Open the home page for links to every screen. Candidate demo link: `/test/demo-token` (use `/test/expired` to see the expired-link state).

Camera, microphone and screen share only work on `localhost` or `https://`. Use Chrome or Edge on a laptop. Phones can't share the screen, so the pre-check asks the candidate to use a laptop.

## Pages and routes

| Page | Route | Who |
|---|---|---|
| Question bank (add, edit, import, filter) | `/assessments/questions` | Admin, HR Manager, Recruiter |
| Tests list | `/assessments/tests` | Admin, HR Manager, Recruiter (Interviewer read-only) |
| Test builder (details, difficulty mix, topics, proctoring rules, points) | `/assessments/tests/new`, `/assessments/tests/:testId` | Admin, HR Manager, Recruiter (Interviewer read-only) |
| Results (every attempt + next step) | `/assessments/results` | Admin, HR Manager, Recruiter |
| Pre-check: device checks, face match, consent | `/test/:token` | Candidate |
| Live proctored test | `/test/:token/live` | Candidate |
| Test submitted / paused | `/test/:token/submitted` | Candidate |
| Test report | `/assessments/reports/:attemptId` | Recruiter, HR Manager |
| Flagged tests waiting for review | `/proctoring/review` | Recruiter, HR Manager |
| Integrity review (Valid / Malpractice + reason) | `/proctoring/review/:attemptId` | Recruiter, HR Manager |

## Folder structure

```
index.html               Vite entry page (loads src/main.jsx)
vite.config.js           Vite + React + Tailwind plugins
.oxlintrc.json           lint rules
public/favicon.svg       HireIQ icon
src/main.jsx             React root, router, Bootstrap Icons, global CSS
src/App.jsx              routes (start page + M4 routes)
src/index.css            Tailwind 4 import, HireIQ colours (@theme) and shared classes (@utility)
src/assets/              images used in the code
src/
  api/client.js            Axios instance (JWT header, readable error text)
  api/m4Api.js             every M4 API call – keep in sync with Vignesh's Swagger
  api/mock.js              fictional mock backend (VITE_USE_MOCK=true)
  shared/components/Timer.jsx            shared countdown timer (also used by M6)
  shared/components/MediaPermission.jsx  shared camera / mic / screen checks (also used by M5)
  shared/hooks/useMediaChecks.js         permission + mic level logic behind it
  shared/utils/                          time format, badge and text helpers
  shared/components/StateView.jsx        loading / empty / error / success states
  modules/m4/routes.jsx    M4 routes to plug into the main app
  modules/m4/pages/        the 8 pages above
  modules/m4/components/   question form, import dialog, palette, warning banner, timeline, clip player
  modules/m4/proctoring/   useProctoring (3-strike reporting), faceDetector (MediaPipe), clipRecorder, violation list
  layout/                  stand-in layouts – replace with Karan Raja's shared layout when merging
```

## How proctoring works

1. Pre-check: camera + mic (`getUserMedia`), entire screen (`getDisplayMedia`, must be "monitor"), full screen, face match with the ID photo (snapshot sent to the backend), consent. **Start test** stays disabled until all 4 checks are green and consent is ticked.
2. During the test `useProctoring` watches: tab / window switch, leaving full screen, screen share stopped, copy / paste, no face for 3 s, more than one face, looking away for more than 5 s (MediaPipe in the browser), and sustained voices (microphone level).
3. Each violation is sent to `POST /m4/attempts/:id/violations/`. **The backend decides** the 3-strike action and answers `warn`, `final` or `freeze`. The page shows warning 1, the final warning, then the pause screen.
4. Evidence: a screenshot at the moment of the violation plus a 10-second camera clip, uploaded in the background.
5. The same violation type is not counted twice within 15 seconds, and one incident of leaving the test (window blur + leaving full screen + screen share stopped within 5 s) counts as **one** strike. Re-sharing the screen or returning to full screen from the overlay is never counted. Camera, screen share and full screen each block the test with an overlay until they are back. If the network drops, violations and answers are kept in the browser and sent when it's back.
6. "Phone detected" needs object detection on the server (Arun Kumar's AI service); the frontend only shows it when the backend reports it.

## API contract (agree with Vignesh, add to Swagger)

| Method | Endpoint | Body → reply |
|---|---|---|
| GET | `/m4/questions/?topic&level&search` | → list of questions |
| GET | `/m4/questions/summary/` | → `{total, easy, medium, hard, by_topic: {topic: {easy, medium, hard}}, tests_using_bank, drafts}` |
| POST / PUT / DELETE | `/m4/questions/` · `/m4/questions/:id/` | `{text, topic, level, options[4], correct, marks}` |
| POST | `/m4/questions/import/` | file (.xlsx / .csv) → `{added, skipped, message}` |
| GET | `/m4/jobs/` | → jobs for the "For job" list |
| GET | `/m4/tests/` | → `[{id, name, job, questions, duration_min, pass_mark, status, saved_at}]` |
| GET / POST / PUT | `/m4/tests/:id/` · `/m4/tests/` | test settings (details, mix, topics, proctoring, points for all 9 violation types) |
| POST | `/m4/tests/:id/publish/` | → test with `status: published`; 400 if the bank lacks questions for the mix |
| GET | `/m4/attempts/invite/:token/` | → invite (candidate, job, duration, valid_until); 404 invalid · 409 already taken · 410 expired |
| POST | `/m4/attempts/invite/:token/face-match/` | photo → `{match, score}` |
| POST | `/m4/attempts/invite/:token/start/` | `{consent, face_score}` → `{attempt_id, duration_sec, questions (no answers), after_third}`. If the attempt is already in progress (page refresh), return the **same** attempt with the **remaining** `duration_sec` and saved `answers` |
| PUT | `/m4/attempts/:id/answer/` | `{question_id, option, marked, time_spent_sec}` (total seconds on that question); 409 once the test is closed |
| POST | `/m4/attempts/:id/violations/` | `{type, at_sec, detail}` → `{violation_id, count, action (warn / final / freeze / terminate), points, integrity}`; points from the test's settings; 409 once closed |
| POST | `/m4/attempts/:id/violations/:vid/clip/` | clip + screenshot (multipart) |
| POST | `/m4/attempts/:id/submit/` | → `{answered, total, time_taken_sec, warnings, status, submitted_at}` |
| GET | `/m4/attempts/` | → `[{id, candidate, job, test_name, score_pct, pass_mark, integrity, violation_count, status, review}]` |
| GET | `/m4/attempts/:id/report/` | → score, integrity, correct / wrong / skipped, violations[], per_question[{n, seconds, correct, skipped}], review; 409 while in progress |
| GET | `/m4/attempts/:id/violations/:vid/clip/` | → `{url, screenshot_url}` short-lived file-service link; **log the view in the audit log** |
| GET | `/m4/reviews/?status=pending` | → flagged attempts, same row shape as `/m4/attempts/` |
| POST | `/m4/attempts/:id/review/` | `{decision: valid / malpractice, reason}` (reason ≥ 10 characters; malpractice refused when the only flags are looking away; 409 if already reviewed) |

Rules the backend must enforce (the frontend only hides buttons): company check on every call, role permissions (section 4.3), the 3-strike rule, integrity score = 100 minus points, never sending correct answers to the browser, and saving every clip view and review in the audit log.

## Merge into the team repo

1. Branch `feature/M4-proctoring` from `develop`.
2. Copy `src/modules/m4`, `src/shared/components/Timer.jsx`, `MediaPermission.jsx`, `StateView.jsx` and `src/shared/hooks/*` into the same paths.
3. Add `m4Routes.staff` inside the staff layout route and `m4Routes.candidate` inside the candidate portal route.
4. Delete `src/layout/*` and `src/api/mock.js` imports if the team already has them; use the shared Axios client from the login module.
5. Set `VITE_USE_MOCK=false` and `VITE_API_URL` to the Django API, test with Vignesh, then ask a teammate to review before merging.

## Roles (demo)

`src/shared/auth.js` stands in for M1: pick a role on the start page. It hides buttons per section 4A (Recruiter can't delete questions, only Admin can choose "End the test", Admin and Interviewer can't review, Interviewer and Management can't open results). Replace it with M1's auth when merging.

## Next step after the test (rule 6.2)

Flagged (any rule break) → recruiter review first. Above the pass mark and (no flags or reviewed Valid) → Round 1. Malpractice → Rejected with reason. Otherwise → Not qualified.

## Test before "done"

- Start test is blocked until camera, mic, screen share and face match are green and consent is ticked.
- Switching tab → warning 1; second break → final warning; third → paused for review (or ended, if Admin chose that).
- Stopping screen share shows the "share again" screen.
- A flagged test appears in the review list; Malpractice can't be saved without a reason, or when the only flags are "looking away".
- Every page works at phone width (390 px) and shows loading, empty and error states.
