import { createContext } from 'react';

/**
 * Shares the e-mail address between the sign-up / forgot-password / verify-email steps.
 * Lives in its own file so page modules only export components (Fast Refresh).
 */
export const AuthFlowContext = createContext({
  email: '',
  setEmail: () => {},
});
