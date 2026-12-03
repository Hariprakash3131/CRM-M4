// Stand-in for M1 (login, roles): the signed-in staff user and a permission check.
// In the team repo, replace this file with M1's auth context – permissions there come from the
// role_permissions table through the API. The frontend only hides buttons; every API checks again.
//
// Section 4A of the brief, M4 rows:
//   Aptitude tests and question bank: Admin CRUD · HR CRUD · Recruiter CRU · Interviewer R
//   Proctoring reports and clips:     Admin R · HR R + review · Recruiter R + review
//   "Admin can set terminate instead of freeze" (rule 6.2)
const PERMS = {
  admin: ['assessments.read', 'assessments.create', 'assessments.update', 'assessments.delete', 'proctoring.read', 'tests.set_terminate'],
  hr_manager: ['assessments.read', 'assessments.create', 'assessments.update', 'assessments.delete', 'proctoring.read', 'proctoring.review'],
  recruiter: ['assessments.read', 'assessments.create', 'assessments.update', 'proctoring.read', 'proctoring.review'],
  interviewer: ['assessments.read'],
  management: [],
};

// Fictional demo users, one per role.
export const DEMO_USERS = {
  admin: { name: 'Arvind Rao', initials: 'AR', roleName: 'Admin' },
  hr_manager: { name: 'Nisha Kapoor', initials: 'NK', roleName: 'HR Manager' },
  recruiter: { name: 'Meera Pillai', initials: 'MP', roleName: 'Recruiter' },
  interviewer: { name: 'Rohit Das', initials: 'RD', roleName: 'Interviewer' },
  management: { name: 'Kiran Shah', initials: 'KS', roleName: 'Management' },
};

const KEY = 'm4-demo-role';

export function currentUser() {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
  const role = stored && DEMO_USERS[stored] ? stored : 'hr_manager';
  return { role, ...DEMO_USERS[role] };
}

export function setDemoRole(role) {
  localStorage.setItem(KEY, role);
}

export const can = (perm) => PERMS[currentUser().role]?.includes(perm) ?? false;
