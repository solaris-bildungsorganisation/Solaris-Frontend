import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import PATHS from '../../shared/constants/paths';
import {
  Login,
  CreateAccount,
  VerifyEmail,
  ChangePassword,
  PasswordChanged,
  ForgotPassword,
} from '../../features/auth';
import { AuthFlowContext } from '../../features/auth/context/AuthFlowContext';
import { DashboardPage } from './DashboardPage';
import { NotFoundShowcase } from './NotFoundShowcase';
import { ScrollToTop } from './ScrollToTop';

/**
 * Core route tree:
 * 1. Login            -> /login (default: / redirects to /login)
 * 2. Sign up          -> /signup
 * 3. Verify Email     -> /verify-email
 * 4. Change Password  -> /change-password
 * 5. Password Changed -> /password-changed
 * 6. Forgot Password  -> /forgot-password
 * 7. Dashboard        -> /dashboard, /dashboard/profile, /dashboard/users
 * 8. 404 Not Found    -> /404, /page1..4, and *
 */
export function RouteTree() {
  const [registeredEmail, setRegisteredEmail] = useState('');

  return (
    <AuthFlowContext.Provider
      value={{ email: registeredEmail, setEmail: setRegisteredEmail }}
    >
      <ScrollToTop />
      <Routes>
        <Route
          path={PATHS.ROOT}
          element={<Navigate to={PATHS.LOGIN} replace />}
        />
        <Route path={PATHS.LOGIN} element={<Login />} />
        <Route path={PATHS.SIGNUP} element={<CreateAccount />} />
        <Route path={PATHS.VERIFY_EMAIL} element={<VerifyEmail />} />
        <Route path={PATHS.CHANGE_PASSWORD} element={<ChangePassword />} />
        <Route path={PATHS.PASSWORD_CHANGED} element={<PasswordChanged />} />
        <Route path={PATHS.FORGOT_PASSWORD} element={<ForgotPassword />} />
        <Route path={PATHS.DASHBOARD} element={<DashboardPage page="dashboard" />} />
        <Route path={PATHS.DASHBOARD_PROFILE} element={<DashboardPage page="profile" />} />
        <Route path={PATHS.DASHBOARD_USERS} element={<DashboardPage page="users" />} />
        <Route path={PATHS.DASHBOARD_ADD_USER} element={<DashboardPage page="add-user" />} />
        <Route path={PATHS.DASHBOARD_VERIFICATION} element={<DashboardPage page="verification" />} />
        <Route path={PATHS.NOT_FOUND} element={<NotFoundShowcase key={1} initialPage={1} />} />
        <Route path={PATHS.PAGE_1} element={<NotFoundShowcase key={1} initialPage={1} />} />
        <Route path={PATHS.PAGE_2} element={<NotFoundShowcase key={2} initialPage={2} />} />
        <Route path={PATHS.PAGE_3} element={<NotFoundShowcase key={3} initialPage={3} />} />
        <Route path={PATHS.PAGE_4} element={<NotFoundShowcase key={4} initialPage={4} />} />
        <Route path="*" element={<NotFoundShowcase key={1} initialPage={1} />} />
      </Routes>
    </AuthFlowContext.Provider>
  );
}
