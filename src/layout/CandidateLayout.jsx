// Candidate portal frame. Tests and interviews open only for a signed-in candidate (section 3A): the
// email / WhatsApp link brings them here and they sign in with password + passkey first.
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { signOut } from '../shared/auth';
import { Icon } from '../shared/components/ui';
import useSession from './useSession';

export default function CandidateLayout() {
  const { user, ok, out } = useSession('candidate');
  const { pathname } = useLocation();
  const nav = useNavigate();
  if (!ok) return <Navigate to={out} replace />;
  const inRoom = /\/(live)$/.test(pathname); // no menu during a live test or interview
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="mx-auto flex min-h-[68px] max-w-[1120px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-8">
          <Link to="/portal" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-ctl bg-brand-900 font-extrabold text-white">Z</span>
            <div><div className="font-extrabold leading-tight">Zenith Tech</div><div className="text-xs text-muted">Candidate portal</div></div>
          </Link>
          {!inRoom && (
            <nav className="flex items-center gap-1 text-sm font-bold" aria-label="Portal">
              <NavLink to="/portal" end className={({ isActive }) => `rounded-lg px-3 py-2 ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600'}`}>My applications</NavLink>
              <NavLink to="/careers" className="rounded-lg px-3 py-2 text-slate-600">Open jobs</NavLink>
              <span className="ml-2 hidden items-center gap-2 sm:flex"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[13px] font-extrabold text-brand-700" title={user.name}>{user.initials}</span></span>
              <button className="rounded-lg px-3 py-2 text-slate-600" onClick={() => { signOut(); nav('/portal/login', { replace: true }); }}><Icon name="box-arrow-right" /><span className="sr-only sm:not-sr-only sm:ml-1">Sign out</span></button>
            </nav>
          )}
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-5 px-4 py-6 sm:px-8 sm:py-7"><Outlet /></main>
    </div>
  );
}
