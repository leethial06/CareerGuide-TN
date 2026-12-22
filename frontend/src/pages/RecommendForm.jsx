import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { TWELFTH_GROUPS, CAREER_INTERESTS } from '../constants/options';

export default function RecommendForm() {
  const { user, isStudent, updateUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    twelfth_group: TWELFTH_GROUPS[0],
    career_interest: CAREER_INTERESTS[0],
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isStudent && user) {
      setForm({
        name: user.name || '',
        email: user.email || '',
        twelfth_group: user.twelfth_group || TWELFTH_GROUPS[0],
        career_interest: user.career_interest || CAREER_INTERESTS[0],
      });
    }
  }, [isStudent, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) return setError('Please enter a valid email address.');

    setSubmitting(true);
    try {
      const res = await api.post('/recommendations', {
        name: form.name.trim(),
        email: form.email.trim(),
        twelfth_group: form.twelfth_group,
        career_interest: form.career_interest,
      });
      if (isStudent && user) {
        updateUser({
          ...user,
          twelfth_group: form.twelfth_group,
          career_interest: form.career_interest,
        });
      }
      navigate(`/results/${res.data.session_id}`, { state: res.data });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Personalized Course Advisor</h1>
          <p>Tell us your 12th standard group and career interest to generate ranked Tamil Nadu college course recommendations.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          {!isStudent && (
            <div className="alert alert-info">
              <span>
                Tip: <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 600 }}>Login</Link> or{' '}
                <Link to="/register" style={{ textDecoration: 'underline', fontWeight: 600 }}>register</Link> to automatically save results to your recommendation history.
              </span>
            </div>
          )}

          <div className="card" style={{ padding: '2rem' }}>
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="rec-name">Student Full Name</label>
                  <input
                    id="rec-name"
                    className="input"
                    placeholder="e.g., Karthik Raja"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="rec-email">Email Address</label>
                  <input
                    id="rec-email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="rec-group">12th Standard Group</label>
                  <select
                    id="rec-group"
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
                  <label htmlFor="rec-interest">Primary Career Interest</label>
                  <select
                    id="rec-interest"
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

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '0.5rem' }} disabled={submitting}>
                <Sparkles size={18} />
                {submitting ? 'Calculating Match Scores...' : 'Generate Course Recommendations'}
                {!submitting && <ArrowRight size={18} />}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
