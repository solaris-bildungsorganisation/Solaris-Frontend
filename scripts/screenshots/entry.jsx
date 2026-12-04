import { createRoot } from 'react-dom/client';
import DashboardHome from '../../src/dashboard/pages/DashboardHome';
import AdminProfile, { DeactivatedModal, WelcomeModal } from '../../src/dashboard/pages/AdminProfile';
import AllUsers from '../../src/dashboard/pages/AllUsers';
import VerificationRequests from '../../src/dashboard/pages/VerificationRequests';

const SCENES = {
  'dashboard-dark': () => <DashboardHome theme="dark" />,
  'dashboard-navy': () => <DashboardHome theme="navy" />,
  'dashboard-light': () => <DashboardHome theme="light" />,
  'profile': () => <AdminProfile />,
  'profile-menus': () => <AdminProfile openMenu="both" />,
  'profile-company-menu': () => <AdminProfile companyMenu />,
  'profile-deactivated': () => <AdminProfile overlay={<DeactivatedModal />} />,
  'profile-welcome': () => <AdminProfile overlay={<WelcomeModal />} />,
  'users': () => <AllUsers />,
  'users-row-menu': () => <AllUsers openRowMenu={0} />,
  'verification': () => <VerificationRequests />,
  'verification-row-menu': () => <VerificationRequests openRowMenu={0} />,
};
const name = new URLSearchParams(location.search).get('s') || 'dashboard-dark';
createRoot(document.getElementById('root')).render(SCENES[name]());
