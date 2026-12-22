import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import LoadingSpinner from '../components/LoadingSpinner';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/recommendations/history')
      .then((res) => setHistory(res.data.history || []))
      .catch((err) => setError(getErrorMessage(err, 'Unable to load your history.')))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Recommendation History</h1>
          <p>Review all previous career guidance sessions saved to your student account.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {error && <div className="alert alert-error">{error}</div>}
          {loading ? (
            <LoadingSpinner label="Loading your history..." />
          ) : history.length === 0 ? (
            <div className="empty-state">
              <h3 style={{ marginBottom: '0.4rem' }}>No saved recommendations yet</h3>
              <p style={{ marginBottom: '1rem' }}>Run the Career Advisor to generate and save your first set of course matches.</p>
              <Link to="/recommend" className="btn btn-primary">
                <Sparkles size={16} /> Get Recommendations
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {history.map((session) => (
                <div key={session.session_id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div>
                      <div className="chip-list" style={{ marginBottom: '0.35rem' }}>
                        <span className="badge badge-purple">{session.twelfth_group}</span>
                        <span className="badge badge-blue">{session.career_interest}</span>
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Calendar size={13} /> {new Date(session.created_at).toLocaleString()}
                      </p>
                    </div>
                    <Link to={`/results/${session.session_id}`} className="btn btn-secondary btn-sm">
                      Open Full Report <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Course</th>
                          <th>Category</th>
                          <th>Duration</th>
                          <th>Match Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        {session.courses.map((c) => (
                          <tr key={c.id}>
                            <td>
                              <Link to={`/courses/${c.course_id}`} style={{ fontWeight: 600, color: 'var(--primary)' }}>
                                {c.course_name}
                              </Link>
                            </td>
                            <td>{c.category}</td>
                            <td>{c.duration}</td>
                            <td><span className="badge badge-green">{c.match_score}%</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
