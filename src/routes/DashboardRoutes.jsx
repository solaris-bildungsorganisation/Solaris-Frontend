import { useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import DashboardHome from '../dashboard/pages/DashboardHome';
import AdminProfile from '../dashboard/pages/AdminProfile';
import AllUsers from '../dashboard/pages/AllUsers';
import VerificationRequests from '../dashboard/pages/VerificationRequests';
import { DEFAULT_SIDEBAR_THEME, SIDEBAR_THEMES } from '../dashboard/styles';

const THEME_KEY = 'solaris.sidebarTheme';

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    return SIDEBAR_THEMES.includes(stored) ? stored : DEFAULT_SIDEBAR_THEME;
  } catch {
    return DEFAULT_SIDEBAR_THEME;
  }
}

/**
 * Thin wrappers that give the (router-agnostic) dashboard pages their runtime wiring:
 *  - navigate callback
 *  - sidebar theme from `?theme=dark|navy|light` (remembered in localStorage)
 *  - profile modals from `?modal=welcome|deactivated`
 */
const withNav = (Page) =>
  function PageWithNav(props) {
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

    return <Page {...props} theme={theme} onNavigate={navigate} modal={modal} onCloseModal={closeModal} />;
  };

export const DashboardHomeRoute = withNav(DashboardHome);
export const AdminProfileRoute = withNav(AdminProfile);
export const AllUsersRoute = withNav(AllUsers);
export const VerificationRequestsRoute = withNav(VerificationRequests);
