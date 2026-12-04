// Where each kind of user lands after signing in
import { ROLE_DEFAULTS } from '../../shared/permissions';

export function landingFor(user) {
  if (user.kind === 'candidate') return '/portal';
  if (user.kind === 'client') return '/client';
  const p = user.permissions || ROLE_DEFAULTS[user.role] || {};
  if (p.reports?.actions.includes('read')) return '/dashboard';
  return '/interviews';
}
