import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errors';
import './Auth.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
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
    if (!form.email.trim()) errors.email = 'Email is required.';
    if (!form.password) errors.password = 'Password is required.';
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
      await login(form.email.trim(), form.password);
      navigate('/dashboard');
    } catch (err) {
      setServerError(
        getErrorMessage(err, 'Could not log in. Check your email and password and try again.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth">
      <h1 className="auth__title">Log in</h1>
      <p className="auth__subtitle">Access your CTAF proposal dashboard.</p>

      {serverError && <div className="auth__error-banner">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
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
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            className={fieldErrors.password ? 'auth__field--invalid' : ''}
          />
          {fieldErrors.password && <div className="auth__field-error">{fieldErrors.password}</div>}
        </div>

        <button type="submit" className="auth__submit" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <div className="auth__switch">
        Don&apos;t have an account? <Link to="/signup">Sign up</Link>
      </div>
    </div>
  );
}