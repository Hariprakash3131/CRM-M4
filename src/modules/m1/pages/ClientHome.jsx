// Client sign-in lands here. The client portal itself (shared candidates, approve / reject) is built by the M7 team.
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { currentUser, signOut } from '../../../shared/auth';
import { Icon } from '../../../shared/components/ui';

export default function ClientHome() {
  const u = currentUser();
  const nav = useNavigate();
  if (u.kind !== 'client') return <Navigate to="/login?as=client&next=/client" replace />;
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="card flex max-w-lg flex-col items-center gap-3 p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-2xl text-brand-600"><Icon name="building" /></span>
        <h1 className="h1">Welcome, {u.name}</h1>
        <p className="sub">You are signed in for <b>{u.client}</b>. The client portal — candidates shared with you, approve or reject with a reason, and HR interview times — opens here in the next release (module M7).</p>
        <button className="btn-ghost mt-2" onClick={() => { signOut(); nav('/login?as=client', { replace: true }); }}><Icon name="box-arrow-right" />Sign out</button>
      </div>
    </div>
  );
}
