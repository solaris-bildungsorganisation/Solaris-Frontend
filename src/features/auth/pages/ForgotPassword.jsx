
import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { AuthLayout } from '../../../layout';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { AuthFlowContext } from '../context/AuthFlowContext';
import { ENABLE_VALIDATION } from '../constants';
import { isValidEmail } from '../utils/email';
import PATHS from '../../../shared/constants/paths';

import shieldKeyIllustration from '../../../assets/images/image (1).svg';
import emailIcon from '../../../assets/icons/mail (1).svg';

import './PasswordRecovery.css';
/**
 * Solaris Education - "Forgot Password?" Page (/forgot-password)
 * Navigates to /verify-email with email in router state on "Continue".
 */
function ForgotPassword({ onContinue }) {
  const navigate = useNavigate();
  const authContext = useContext(AuthFlowContext);

  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'حقل البريد الإلكتروني مطلوب.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError('');

    if (ENABLE_VALIDATION) {
      const validationErrors = validateForm();

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const trimmedEmail = email.trim();

      const response = await axios.post(
        `http://127.0.0.1:8000/api/v1/auth/forgot-password`,
        {
          identifier: trimmedEmail,
        },
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );

      if (authContext?.setEmail) {
        authContext.setEmail(trimmedEmail);
      }

      if (onContinue) {
        onContinue(trimmedEmail);
      }

      navigate(PATHS.VERIFY_EMAIL, {
        state: {
          email: trimmedEmail,
          identifier: trimmedEmail,
          purpose: 'password_reset',
          message: response.data?.message,
        },
      });

    } catch (error) {
      console.error('Forgot password error:', error);

      const status = error.response?.status;
      const responseData = error.response?.data;

      if (status === 422) {
        const serverErrors = responseData?.errors || {};
        const nextErrors = {};

        if (serverErrors.identifier) {
          nextErrors.email = serverErrors.identifier[0];
        }

        setErrors(nextErrors);

        setSubmitError(
          responseData?.message || 'يرجى التحقق من البيانات المدخلة.'
        );

      } else if (status === 429) {
        setSubmitError(
          'عدد كبير جداً من المحاولات. يرجى المحاولة لاحقاً.'
        );

      } else {
        setSubmitError(
          responseData?.message ||
          'تعذر الاتصال بالخادم. يرجى المحاولة مرة أخرى.'
        );
      }

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout contentClassName="recovery-card">
      <div className="auth-step-content">

        <div className="auth-illustration-wrapper">
          <img
            src={shieldKeyIllustration}
            alt="Password recovery security shield illustration"
            className="auth-illustration"
          />
        </div>

        <h2 className="auth-step-heading">Forgot Password?</h2>

        <p className="auth-step-description">
          Please enter your email to reset your password
        </p>

        <form
          className="recovery-form recovery-form--forgot"
          onSubmit={handleSubmit}
          noValidate
        >
          <InputField
            id="email"
            name="email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
              setSubmitError('');
            }}
            placeholder="Enter your email"
            autoComplete="email"
            icon={emailIcon}
            error={ENABLE_VALIDATION ? errors.email : undefined}
            disabled={isSubmitting}
          />

          {submitError && (
            <p className="recovery-error" role="alert">
              {submitError}
            </p>
          )}

          <div className="remember-password-row">
            <span className="remember-password-text">
              Remember your password?
            </span>

            <Link to={PATHS.LOGIN} className="remember-login-link">
              Log in
            </Link>
          </div>

          <PrimaryButton
            type="submit"
            className="recovery-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Continue'}
          </PrimaryButton>
        </form>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;
