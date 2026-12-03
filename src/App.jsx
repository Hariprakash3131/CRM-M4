import { useState } from 'react';
import { Navigate, Route, Routes, Link } from 'react-router-dom';
import StaffLayout from './layout/StaffLayout';
import CandidateLayout from './layout/CandidateLayout';
import { m4Routes } from './modules/m4/routes';
import { DEMO_USERS, currentUser, setDemoRole } from './shared/auth';

// Demo start page: links to every M4 screen and a role switch to check what each role can see.
function Home() {
  const [role, setRole] = useState(currentUser().role);
  const pick = (r) => { setDemoRole(r); setRole(r); };
  const links = [
    ['Question bank', '/assessments/questions', 'Staff'], ['Tests', '/assessments/tests', 'Staff'], ['Test builder', '/assessments/tests/7', 'Staff'],
    ['Results', '/assessments/results', 'Staff'], ['Test report', '/assessments/reports/31', 'Staff'],
    ['Integrity review queue', '/proctoring/review', 'Staff'], ['Integrity review', '/proctoring/review/31', 'Staff'],
    ['Test pre-check (freeze after 3rd strike)', '/test/demo-token', 'Candidate'], ['Test pre-check (end after 3rd strike)', '/test/demo-terminate', 'Candidate'],
    ['Expired test link', '/test/expired', 'Candidate'],
  ];
  return (
    <div className="mx-auto max-w-xl p-8">
      <h1 className="h1">HireIQ · M4 Aptitude test and proctoring</h1>
      <p className="sub mt-2">Frontend by Hari Prakash. Demo data is fictional.</p>
      <label className="label mt-6">Signed in as (demo role)
        <select className="input" value={role} onChange={(e) => pick(e.target.value)}>
          {Object.entries(DEMO_USERS).map(([k, u]) => <option key={k} value={k}>{u.roleName} · {u.name}</option>)}
        </select>
      </label>
      <div className="mt-6 flex flex-col gap-2">
        {links.map(([t, to, who]) => (
          <Link key={to} to={to} className="card flex items-center justify-between py-3 hover:border-brand-200">
            <span className="font-bold">{t}</span><span className="text-xs text-muted">{who}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route element={<StaffLayout />}>{m4Routes.staff}</Route>
      <Route element={<CandidateLayout />}>{m4Routes.candidate}</Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
