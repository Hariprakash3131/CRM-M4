// Candidate portal home: every application with its steps, the next action (test / interview link) and a
// plain message. Privacy (DPDP Act 2023): download my data, ask to delete it.
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { portal } from '../../../api/coreApi';
import { errorText } from '../../../api/client';
import useLoad from '../../../shared/hooks/useLoad';
import Load from '../../../shared/components/Load';
import StateView from '../../../shared/components/StateView';
import { Badge, Card, Icon, Modal, Toast } from '../../../shared/components/ui';
import { day } from '../../../shared/utils/when';

const KIND = { not_qualified: 'mut', rejected: 'err', no_show: 'err', withdrawn: 'mut', selected: 'ok', joined: 'ok', offer_accepted: 'ok', client_approved: 'ok', round2_passed: 'ok' };

export default function Portal() {
  const loc = useLocation();
  const nav = useNavigate();
  const q = useLoad(() => portal.me());
  const [toast, setToast] = useState(null);
  const [del, setDel] = useState(false);
  const download = async () => {
    try {
      const d = await portal.exportData();
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }));
      a.download = 'my-zenith-tech-data.json'; a.click(); URL.revokeObjectURL(a.href);
      setToast({ kind: 'ok', text: 'Your data was downloaded' });
    } catch (e) { setToast({ kind: 'err', text: errorText(e) }); }
  };
  return (
    <Load q={q}>{(me) => (
      <>
        {loc.state?.applied && <div role="status" className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800"><Icon name="check-circle-fill" />Application sent for {loc.state.applied}.{loc.state.linked ? ' It is linked to your existing profile.' : ''} Our AI is reading your CV — your status updates here.</div>}
        <div><h1 className="h1">Hi {me.name.split(' ')[0]}</h1><p className="sub mt-1">Your applications at Zenith Tech. We’ll also send a link by email or WhatsApp when something needs you.</p></div>
        {!me.applications.length && <StateView kind="empty" heading="No applications yet" sub="Find a role that fits you." cta="See open jobs" onCta={() => nav('/careers')} />}
        {me.applications.map((a) => (
          <Card key={a.id} title={a.job.title} right={<Badge kind={KIND[a.status] || 'info'}>{a.status_label}</Badge>}>
            <p className="-mt-2 mb-4 text-xs text-muted">{a.job.location} · applied {day(a.applied_at)}</p>
            <ol className="flex flex-col gap-0 sm:flex-row" aria-label="Hiring steps">
              {a.steps.map((s, i) => (
                <li key={s.key} className="flex flex-1 items-center gap-2 sm:flex-col sm:items-start sm:gap-1.5">
                  <div className="flex items-center gap-2 sm:w-full">
                    <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold ${s.state === 'done' ? 'bg-green-600 text-white' : s.state === 'current' ? 'bg-brand-600 text-white' : s.state === 'failed' ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                      {s.state === 'done' ? <Icon name="check-lg" /> : s.state === 'failed' ? <Icon name="x-lg" /> : i + 1}</span>
                    {i < a.steps.length - 1 && <span className={`hidden h-0.5 flex-1 sm:block ${s.state === 'done' ? 'bg-green-600' : 'bg-slate-200'}`} />}
                  </div>
                  <span className={`text-xs font-semibold sm:pr-2 ${s.state === 'current' ? 'text-brand-700' : 'text-muted'}`}>{s.title}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-col gap-3 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center">
              <p className="flex-1 text-sm">{a.message}</p>
              {a.next && <Link to={a.next.to} className="btn-primary">{a.next.label}<Icon name="arrow-right" /></Link>}
            </div>
          </Card>
        ))}
        <Card title="Your account and privacy">
          <div className="grid gap-4 sm:grid-cols-2">
            <dl className="text-sm"><dt className="text-xs text-muted">Email</dt><dd className="font-bold">{me.email}</dd><dt className="mt-2 text-xs text-muted">Mobile</dt><dd className="font-bold">{me.phone}</dd>
              <dt className="mt-2 text-xs text-muted">Sign-in</dt><dd className="font-bold">{me.passkey ? <><Icon name="fingerprint" className="text-green-700" /> Password + passkey</> : 'Password'}</dd></dl>
            <div className="flex flex-col gap-2 sm:items-end">
              <button className="btn-ghost" onClick={download}><Icon name="download" />Download my data</button>
              <button className="btn-danger" onClick={() => setDel(true)}><Icon name="trash" />Ask to delete my data</button>
              <p className="text-xs text-muted sm:text-right">Recordings are deleted automatically after 90 days.</p>
            </div>
          </div>
        </Card>
        {del && <Modal title="Delete my data?" onClose={() => setDel(false)} footer={<><button className="btn-ghost" onClick={() => setDel(false)}>Keep my data</button><button className="btn-danger" onClick={async () => { try { const r = await portal.requestDelete(); setDel(false); setToast({ kind: 'ok', text: `Request received. Your data is deleted within ${r.within_days} days.` }); } catch (e) { setToast({ kind: 'err', text: errorText(e) }); } }}>Yes, delete my data</button></>}>
          <p className="text-sm">We delete your CV, test and interview recordings and your profile, and stop every open application. Records the law requires us to keep (like an accepted offer) stay until their legal period ends.</p>
        </Modal>}
        {toast && <Toast kind={toast.kind} onClose={() => setToast(null)}>{toast.text}</Toast>}
      </>
    )}</Load>
  );
}
