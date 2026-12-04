// Small shared UI pieces that match the HireIQ design system.
export function Icon({ name, className = '' }) {
  return <i className={`bi bi-${name} ${className}`} aria-hidden="true" />;
}

const BADGE = {
  ok: 'bg-green-100 text-green-700', info: 'bg-brand-100 text-brand-700', warn: 'bg-amber-100 text-amber-700',
  err: 'bg-red-100 text-red-700', mut: 'bg-slate-100 text-slate-600',
};
export function Badge({ kind = 'info', children }) {
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${BADGE[kind]}`}>{children}</span>;
}


export function PageHeader({ title, sub, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div>
        <h1 className="h1">{title}</h1>
        {sub && <div className="sub mt-1">{sub}</div>}
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}

export function Card({ title, right, className = '', children }) {
  return (
    <section className={`card rise min-w-0 ${className}`}>
      {(title || right) && (
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="h2">{title}</h2>}
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Kpi({ label, value, note, noteKind = 'ok', icon = 'bar-chart' }) {
  const nc = { ok: 'text-green-700', warn: 'text-amber-700', err: 'text-red-700', mut: 'text-muted' }[noteKind];
  return (
    <div className="card rise p-[18px]">
      <div className="flex items-center gap-2.5 text-[13px] font-semibold text-muted">
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-ctl bg-brand-50 text-brand-600"><Icon name={icon} /></span>
        {label}
      </div>
      <div className="mt-2.5 text-[26px] font-extrabold">{value}</div>
      {note && <div className={`mt-1 text-xs font-bold ${nc}`}>{note}</div>}
    </div>
  );
}

export function Avatar({ initials, size = 36 }) {
  return (
    <span style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      className="flex flex-none items-center justify-center rounded-full bg-brand-100 font-extrabold text-brand-700">{initials}</span>
  );
}

export function Toast({ kind = 'ok', children, onClose }) {
  const c = kind === 'ok' ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200';
  return (
    <div role="status" className={`fixed bottom-24 left-1/2 z-50 -translate-x-1/2 sm:bottom-6 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lift ${c}`}>
      <Icon name={kind === 'ok' ? 'check-circle' : 'exclamation-circle'} />
      <span>{children}</span>
      {onClose && <button onClick={onClose} aria-label="Close" className="ml-2"><Icon name="x-lg" /></button>}
    </div>
  );
}

export function Modal({ title, children, onClose, footer }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-900/40 p-0 sm:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <div className="w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white p-6 rise">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <button onClick={onClose} className="btn-ghost h-9 w-9 px-0" aria-label="Close"><Icon name="x-lg" /></button>
        </div>
        {children}
        {footer && <div className="mt-5 flex flex-wrap justify-end gap-2.5">{footer}</div>}
      </div>
    </div>
  );
}
