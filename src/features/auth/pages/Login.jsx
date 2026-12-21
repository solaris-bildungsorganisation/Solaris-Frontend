
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../../layout';
import InputField from '../components/InputField';
import PasswordField from '../components/PasswordField';
import PrimaryButton from '../components/PrimaryButton';
import { ENABLE_VALIDATION } from '../constants';
import { isValidEmail } from '../utils/email';
import PATHS from '../../../shared/constants/paths';

import emailIcon from '../../../assets/icons/mail (1).svg';

import './Login.css';
import axios from 'axios';
/**
 * Solaris Education - Step 1: "Log In" Page (/login)
 * Links to /forgot-password ("Forgot password?") and /signup ("Sign up").
 * Submitting "Log In" navigates to the dashboard (PATHS.DASHBOARD).
 */
function Login({ onLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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

    if (!password) {
      nextErrors.password = 'حقل كلمة المرور مطلوب.';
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
      const response = await axios.post(
        `http://127.0.0.1:8000/api/v1/auth/login`,
        {
          identifier: email.trim(),
          password: password,
        },
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );

      const responseData = response.data;

        if (responseData.two_factor_required) {
        navigate(PATHS.TWO_FACTOR, {
          state: {
            challengeToken: responseData.challenge_token,
            email: email.trim(),
            expiresIn: responseData.expires_in,
          },
        });

        return;
      }

       const { access_token, token_type, data } = responseData;

      if (!access_token || !data) {
        throw new Error('استجابة تسجيل الدخول من الخادم غير صالحة.');
      }

      localStorage.setItem('token', access_token);
      localStorage.setItem('token_type', token_type || 'Bearer');
      localStorage.setItem('user', JSON.stringify(data));

      if (onLogin) {
        onLogin(data, access_token);
      }

      navigate(PATHS.DASHBOARD);

    } catch (error) {
      console.error('Login error:', error);

      const status = error.response?.status;
      const responseData = error.response?.data;

      if (status === 422) {
        const serverErrors = responseData?.errors || {};
        const nextErrors = {};

        if (serverErrors.identifier || serverErrors.email) {
          nextErrors.email = (
            serverErrors.identifier || serverErrors.email
          )[0];
        }

        if (serverErrors.password) {
          nextErrors.password = serverErrors.password[0];
        }

        setErrors(nextErrors);

        setSubmitError(
          responseData?.message || 'يرجى التحقق من البيانات المدخلة.'
        );

      } else if (status === 401) {
        setSubmitError(
          responseData?.message || 'بيانات الدخول غير صحيحة.'
        );

      } else if (status === 403) {
        setSubmitError(
          responseData?.message ||
          'الحساب غير مفعل أو غير متاح لتسجيل الدخول.'
        );

      } else if (status === 429) {
        setSubmitError(
          'عدد كبير جداً من محاولات تسجيل الدخول. يرجى المحاولة لاحقاً.'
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
    <AuthLayout>
      <header className="form-header">
        <h2 className="form-title">Welcome Back</h2>
        <p className="form-subtitle">
          Log in to your Solaris account to continue learning and growing.
        </p>
      </header>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <InputField
          id="login-email"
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

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            clearFieldError('password');
            setSubmitError('');
          }}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={ENABLE_VALIDATION ? errors.password : undefined}
          disabled={isSubmitting}
          isVisible={showPassword}
          onToggleVisibility={() =>
            setShowPassword((prev) => !prev)
          }
        />

        {submitError && (
          <p className="login-error" role="alert">
            {submitError}
          </p>
        )}

        <div className="login-options-row">
          <Link to={PATHS.FORGOT_PASSWORD} className="forgot-password-link">
            Forgot password?
          </Link>
        </div>

        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Log In'}
        </PrimaryButton>

        <p className="login-prompt">
          Don&apos;t have an account?{' '}
          <Link to={PATHS.SIGNUP} className="login-link">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;
