import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errors';
import './Auth.css';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Name is required.';
    if (!form.email.trim()) errors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address.';
    if (!form.password) errors.password = 'Password is required.';
    else if (form.password.length < 8) errors.password = 'Password must be at least 8 characters.';
    if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match.';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await signup(form.name.trim(), form.email.trim(), form.password);
      navigate('/dashboard');
    } catch (err) {
      setServerError(
        getErrorMessage(err, 'Could not create an account. That email may already be registered.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth">
      <h1 className="auth__title">Create an account</h1>
      <p className="auth__subtitle">Set up access to submit and track CTAF proposals.</p>

      {serverError && <div className="auth__error-banner">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="auth__field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className={fieldErrors.name ? 'auth__field--invalid' : ''}
          />
          {fieldErrors.name && <div className="auth__field-error">{fieldErrors.name}</div>}
        </div>

        <div className="auth__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className={fieldErrors.email ? 'auth__field--invalid' : ''}
          />
          {fieldErrors.email && <div className="auth__field-error">{fieldErrors.email}</div>}
        </div>

        <div className="auth__field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            className={fieldErrors.password ? 'auth__field--invalid' : ''}
          />
          {fieldErrors.password && <div className="auth__field-error">{fieldErrors.password}</div>}
        </div>

        <div className="auth__field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={fieldErrors.confirmPassword ? 'auth__field--invalid' : ''}
          />
          {fieldErrors.confirmPassword && (
            <div className="auth__field-error">{fieldErrors.confirmPassword}</div>
          )}
        </div>

        <button type="submit" className="auth__submit" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Sign up'}
        </button>
      </form>

      <div className="auth__switch">
        Already have an account? <Link to="/login">Log in</Link>
      </div>
    </div>
  );
}