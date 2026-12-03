// Stand-in for the shared app layout (owned by Karan Raja in the team repo).
// When merging, delete this file and wrap the M4 staff pages in the shared <AppLayout>.
import { NavLink, Outlet } from 'react-router-dom';
import { Icon } from '../shared/components/ui';
import { currentUser } from '../shared/auth';

const NAV = [
  ['speedometer2', 'Dashboard', null], ['briefcase', 'Jobs', null], ['people', 'Candidates', null],
  ['kanban', 'Shortlist board', null], ['ui-checks', 'Assessments', '/assessments'],
  ['shield-check', 'Proctoring', '/proctoring/review'], ['camera-video', 'Interviews', null],
  ['file-earmark-text', 'Offers', null], ['person-check', 'Onboarding', null],
  ['building', 'Client portal', null], ['bar-chart', 'Reports', null], ['gear', 'Settings', null],
];
const MOBILE = [['house', 'Home', null], ['ui-checks', 'Tests', '/assessments'], ['shield-check', 'Review', '/proctoring/review'], ['three-dots', 'More', null]];

export default function StaffLayout() {
  const user = currentUser();
  return (
    <div className="flex min-h-screen">
      <aside className="hidden lg:flex w-[248px] flex-none flex-col border-r border-line bg-white px-4 py-5">
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-ctl bg-brand-600 text-white"><Icon name="stars" /></span>
          <div><div className="font-extrabold leading-tight">HireIQ</div><div className="text-xs text-muted">AI Recruitment CRM</div></div>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV.map(([icon, label, to]) => (to ? (
            <NavLink key={label} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-ctl px-3 py-2.5 text-[15px] font-semibold ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-brand-50 hover:text-brand-600'}`}>
              <Icon name={icon} />{label}
            </NavLink>
          ) : (
            <span key={label} className="flex items-center gap-3 rounded-ctl px-3 py-2.5 text-[15px] font-semibold text-slate-400" title="Another module"><Icon name={icon} />{label}</span>
          )))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[76px] items-center justify-between border-b border-line bg-white px-5 lg:px-8">
          <div className="text-sm font-bold text-muted">Assessments · Aptitude and proctoring</div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[13px] font-extrabold text-brand-700">{user.initials}</span>
            <div className="hidden sm:block"><div className="text-sm font-bold">{user.name}</div><div className="text-xs text-muted">{user.roleName}</div></div>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-5 px-4 pb-28 pt-5 sm:px-8 sm:pb-10 sm:pt-7"><Outlet /></main>
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white lg:hidden">
          {MOBILE.map(([icon, label, to]) => (to ? (
            <NavLink key={label} to={to} className={({ isActive }) => `flex h-[68px] flex-col items-center justify-center gap-1 text-xs font-bold ${isActive ? 'text-brand-600' : 'text-slate-500'}`}>
              <Icon name={icon} className="text-lg" />{label}
            </NavLink>
          ) : <span key={label} className="flex h-[68px] flex-col items-center justify-center gap-1 text-xs font-bold text-slate-400"><Icon name={icon} className="text-lg" />{label}</span>))}
        </nav>
      </div>
    </div>
  );
}
