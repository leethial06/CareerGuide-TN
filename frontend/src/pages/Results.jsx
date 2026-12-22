import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Briefcase, Building2, History as HistoryIcon, Sparkles } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Results() {
  const { sessionId } = useParams();
  const location = useLocation();
  const { isStudent } = useAuth();

  const [data, setData] = useState(location.state || null);
  const [loading, setLoading] = useState(!location.state);
  const [error, setError] = useState('');

  useEffect(() => {
    if (location.state?.session_id === sessionId) return;
    setLoading(true);
    api
      .get(`/recommendations/session/${sessionId}`)
      .then((res) => setData(res.data))
      .catch((err) => setError(getErrorMessage(err, 'Could not load recommendation results.')))
      .finally(() => setLoading(false));
  }, [sessionId, location.state]);

  if (loading) return <LoadingSpinner label="Loading recommendation results..." />;
  if (error || !data) {
    return (
      <div className="container section">
        <div className="alert alert-error">{error || 'Session not found.'}</div>
        <Link to="/recommend" className="btn btn-primary">Try Advisor Again</Link>
      </div>
    );
  }

  const { student, recommendations } = data;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Link to="/recommend" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.7rem' }}>
            <ArrowLeft size={16} /> New Recommendation
          </Link>
          <h1>Recommended Courses for {student.name}</h1>
          <p>
            Based on <strong>{student.twelfth_group}</strong> and interest in <strong>{student.career_interest}</strong> — {recommendations.length} eligible matches ranked by compatibility score.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="chip-list">
              <span className="badge badge-purple">{student.twelfth_group}</span>
              <span className="badge badge-blue">{student.career_interest}</span>
              {data.saved_to_account && <span className="badge badge-green">Saved to your history</span>}
            </div>
            {isStudent && (
              <Link to="/history" className="btn btn-secondary btn-sm">
                <HistoryIcon size={15} /> View Full History
              </Link>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {recommendations.map((course, idx) => (
              <article key={course.id || course.code} className="card card-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '260px' }}>
                    <div className="chip-list" style={{ marginBottom: '0.45rem' }}>
                      <span className="badge badge-amber">#{idx + 1} Best Match</span>
                      <span className="badge badge-purple">{course.category}</span>
                      <span className="badge badge-blue">{course.code}</span>
                    </div>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>{course.name}</h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--purple)', fontWeight: 600, marginBottom: '0.6rem' }}>
                      <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                      {course.reason}
                    </p>

                    <div className="course-meta">
                      <span><Clock size={15} /> Duration: <strong>{course.duration}</strong></span>
                      <span><Briefcase size={15} /> Salary: <strong>{course.avg_salary || 'Varies'}</strong></span>
                    </div>

                    <p style={{ fontSize: '0.92rem', marginBottom: '0.55rem' }}>
                      <strong>Career Opportunities:</strong>{' '}
                      <span style={{ color: 'var(--text-muted)' }}>{course.career_opportunities}</span>
                    </p>
                    {course.top_tn_colleges && (
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        <Building2 size={14} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                        <strong>Top TN Colleges:</strong> {course.top_tn_colleges}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.7rem' }}>
                    <div className="score-ring" style={{ width: '74px', height: '74px', fontSize: '1.2rem' }}>
                      <span>{course.match_score}%</span>
                      <small>MATCH</small>
                    </div>
                    <div className="progress-track" style={{ width: '74px' }}>
                      <div className="progress-fill" style={{ width: `${course.match_score}%` }} />
                    </div>
                    <Link to={`/courses/${course.id}`} className="btn btn-secondary btn-sm">
                      Full Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
