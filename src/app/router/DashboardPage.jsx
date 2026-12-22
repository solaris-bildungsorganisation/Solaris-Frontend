import { useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { DashboardHome } from '../../features/dashboard';
import { AdminProfile } from '../../features/profile';
import { AddUser, AllUsers, VerificationRequests } from '../../features/users';
import { SIDEBAR_THEMES } from '../../shared/constants/styles';
import { readStoredTheme, THEME_KEY } from './readStoredTheme';

const PAGES = {
  dashboard: DashboardHome,
  profile: AdminProfile,
  users: AllUsers,
  'add-user': AddUser,
  verification: VerificationRequests,
};

/**
 * Gives a (router-agnostic) dashboard page its runtime wiring:
 *  - navigate callback
 *  - sidebar theme from `?theme=dark|navy|light` (remembered in localStorage)
 *  - profile modals from `?modal=welcome|deactivated`
 */
export function DashboardPage({ page }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const requested = params.get('theme');
  let theme = readStoredTheme();
  if (SIDEBAR_THEMES.includes(requested)) {
    theme = requested;
    try {
      window.localStorage.setItem(THEME_KEY, requested);
    } catch {
      /* storage unavailable – the theme just won't persist */
    }
  }

  const modal = params.get('modal');
  const closeModal = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('modal');
        return next;
      },
      { replace: true },
    );
  }, [setParams]);

  const Page = PAGES[page];
  return <Page theme={theme} onNavigate={navigate} modal={modal} onCloseModal={closeModal} />;
}
