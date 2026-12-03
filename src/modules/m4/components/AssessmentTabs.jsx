// Tabs across the Assessments pages: question bank, tests, results.
import { NavLink } from 'react-router-dom';
import { can } from '../../../shared/auth';

export default function AssessmentTabs() {
  const tabs = [
    ['/assessments/questions', 'Question bank', true],
    ['/assessments/tests', 'Tests', true],
    ['/assessments/results', 'Results', can('proctoring.read')],
  ].filter((t) => t[2]);
  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-line" aria-label="Assessments">
      {tabs.map(([to, label]) => (
        <NavLink key={to} to={to} end={to !== '/assessments/tests'}
          className={({ isActive }) => `-mb-px whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-bold ${isActive ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-brand-600'}`}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
