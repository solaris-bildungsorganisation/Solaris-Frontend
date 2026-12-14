import { createRoot } from 'react-dom/client';
import { DashboardHome } from '../../src/features/dashboard';
import { AdminProfile, DeactivatedModal, WelcomeModal } from '../../src/features/profile';
import { AllUsers, VerificationRequests } from '../../src/features/users';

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
