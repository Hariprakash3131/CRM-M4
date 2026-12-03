// Candidate portal frame for the test pages (no staff menu, no bottom bar during the test).
import { Outlet } from 'react-router-dom';
import { Icon } from '../shared/components/ui';

export default function CandidateLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-6 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-ctl bg-brand-600 text-white"><Icon name="stars" /></span>
          <div><div className="font-extrabold leading-tight">HireIQ</div><div className="text-xs text-muted">Candidate portal · Zenith Tech</div></div>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[13px] font-extrabold text-brand-700">PS</span>
      </header>
      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-5 px-4 py-6 sm:px-8 sm:py-7"><Outlet /></main>
    </div>
  );
}
