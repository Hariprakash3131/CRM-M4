// HireIQ frontend (M1–M5). Public career site, sign-in, the staff app and the candidate portal.
// Offers, onboarding (M6), the client portal (M7) and the chatbot are built by other teams.
import { Navigate, Route, Routes } from 'react-router-dom';
import StaffLayout from './layout/StaffLayout';
import CandidateLayout from './layout/CandidateLayout';
import PublicLayout from './layout/PublicLayout';
import Login from './modules/m1/pages/Login';
import Setup from './modules/m1/pages/Setup';
import SessionEnded from './modules/m1/pages/SessionEnded';
import ClientHome from './modules/m1/pages/ClientHome';
import Marketplace from './modules/m1/pages/Marketplace';
import { landingFor } from './modules/m1/landing';
import { m1Routes } from './modules/m1/routes';
import { m2Routes } from './modules/m2/routes';
import { m3Routes } from './modules/m3/routes';
import { m4Routes } from './modules/m4/routes';
import { m5Routes } from './modules/m5/routes';
import { currentUser } from './shared/auth';
import NoAccess from './shared/components/NoAccess';

function Start() {
  const u = currentUser();
  return <Navigate to={u.kind === 'guest' ? '/login' : landingFor(u)} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/login" element={<Login />} />
      <Route path="/setup" element={<Setup />} />
      <Route path="/session-ended" element={<SessionEnded />} />
      <Route path="/client" element={<ClientHome />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route element={<PublicLayout />}>{m2Routes.public}<Route path="/portal/login" element={<Login fixedKind="candidate" />} /></Route>
      <Route element={<StaffLayout />}>
        {m1Routes.staff}{m2Routes.staff}{m3Routes.staff}{m4Routes.staff}{m5Routes.staff}
        <Route path="/no-access" element={<NoAccess />} />
      </Route>
      <Route element={<CandidateLayout />}>{m2Routes.candidate}{m4Routes.candidate}{m5Routes.candidate}</Route>
      <Route path="*" element={<Start />} />
    </Routes>
  );
}
