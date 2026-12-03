// Hides a page from roles that may not open it (section 4A). The API checks again on every call.
import { Outlet } from 'react-router-dom';
import { can, currentUser } from '../../../shared/auth';
import StateView from '../../../shared/components/StateView';

export default function Allow({ perm }) {
  if (can(perm)) return <Outlet />;
  return <StateView kind="error" heading="You don’t have access to this page" sub={`Your role (${currentUser().roleName}) can’t open this page. Ask your Admin if you need access.`} />;
}
