import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, LogIn } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { TWELFTH_GROUPS, CAREER_INTERESTS } from '../constants/options';

export default function StudentAuth({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    twelfth_group: TWELFTH_GROUPS[0],
    career_interest: CAREER_INTERESTS[0],
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { login, isStudent, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode]);

  useEffect(() => {
    if (isStudent) navigate('/recommend', { replace: true });
    if (isAdmin) navigate('/admin', { replace: true });
  }, [isStudent, isAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && form.name.trim().length < 2) {
      return setError('Please enter your full name.');
    }
    if (!form.email.includes('@')) {
      return setError('Please enter a valid email address.');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }

    setSubmitting(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload =
        mode === 'login'
          ? { email: form.email.trim(), password: form.password }
          : {
              name: form.name.trim(),
              email: form.email.trim(),
              password: form.password,
              twelfth_group: form.twelfth_group,
              career_interest: form.career_interest,
            };
      const res = await api.post(endpoint, payload);
      login(res.data.token, res.data.user);
      navigate('/recommend');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-wrap">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 800 }}>
            {mode === 'login' ? 'Student Login' : 'Create Student Account'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {mode === 'login'
              ? 'Sign in to save and review your recommendation history.'
              : 'Register to get personalized recommendations and history tracking.'}
          </p>
        </div>

        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Login
          </button>
          <button
            type="button"
            className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Register
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                className="input"
                placeholder="e.g., Priya Dharshini"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="student@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder={mode === 'register' ? 'At least 6 characters' : 'Enter password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {mode === 'register' && (
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="group">12th Standard Group</label>
                <select
                  id="group"
                  className="select"
                  value={form.twelfth_group}
                  onChange={(e) => setForm({ ...form, twelfth_group: e.target.value })}
                >
                  {TWELFTH_GROUPS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="interest">Career Interest</label>
                <select
                  id="interest"
                  className="select"
                  value={form.career_interest}
                  onChange={(e) => setForm({ ...form, career_interest: e.target.value })}
                >
                  {CAREER_INTERESTS.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={submitting}>
            {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
            {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
