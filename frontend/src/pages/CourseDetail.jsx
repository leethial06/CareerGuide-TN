import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Briefcase, GraduationCap, Building2, Sparkles } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import LoadingSpinner from '../components/LoadingSpinner';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api
      .get(`/courses/${id}`)
      .then((res) => setCourse(res.data.course))
      .catch((err) => setError(getErrorMessage(err, 'Course not found.')))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading course details..." />;
  if (error || !course) {
    return (
      <div className="container section">
        <div className="alert alert-error">{error || 'Course not found.'}</div>
        <Link to="/courses" className="btn btn-secondary"><ArrowLeft size={16} /> Back to Courses</Link>
      </div>
    );
  }

  const groups = (course.eligible_groups || '').split(',').map((s) => s.trim()).filter(Boolean);
  const interests = (course.interests || '').split(',').map((s) => s.trim()).filter(Boolean);
  const careers = (course.career_opportunities || '').split(',').map((s) => s.trim()).filter(Boolean);
  const colleges = (course.top_tn_colleges || '').split(',').map((s) => s.trim()).filter(Boolean);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.8rem' }}>
            <ArrowLeft size={16} /> Back to Explore Courses
          </Link>
          <div className="chip-list" style={{ marginBottom: '0.6rem' }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>{course.category}</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>{course.code}</span>
          </div>
          <h1>{course.name}</h1>
          <p>{course.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
            <div className="card stat-card">
              <div className="feature-icon" style={{ margin: 0 }}><Clock size={22} /></div>
              <div>
                <div className="stat-card-value" style={{ fontSize: '1.25rem' }}>{course.duration}</div>
                <div className="stat-card-label">Program Duration</div>
              </div>
            </div>
            <div className="card stat-card">
              <div className="feature-icon" style={{ margin: 0 }}><GraduationCap size={22} /></div>
              <div>
                <div className="stat-card-value" style={{ fontSize: '1.25rem' }}>{course.degree_type}</div>
                <div className="stat-card-label">Degree Level</div>
              </div>
            </div>
            <div className="card stat-card">
              <div className="feature-icon" style={{ margin: 0 }}><Briefcase size={22} /></div>
              <div>
                <div className="stat-card-value" style={{ fontSize: '1.25rem' }}>{course.avg_salary || 'Varies'}</div>
                <div className="stat-card-label">Typical Salary Range</div>
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
            <div className="card">
              <h3 style={{ marginBottom: '0.75rem' }}>Eligible 12th Groups</h3>
              <div className="chip-list">
                {groups.map((g) => <span key={g} className="badge badge-green">{g}</span>)}
              </div>
              <h3 style={{ margin: '1.2rem 0 0.75rem' }}>Aligned Career Interests</h3>
              <div className="chip-list">
                {interests.map((i) => <span key={i} className="badge badge-purple">{i}</span>)}
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '0.75rem' }}>Career Opportunities</h3>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-muted)' }}>
                {careers.map((c) => <li key={c} style={{ marginBottom: '0.3rem' }}>{c}</li>)}
              </ul>
            </div>
          </div>

          {colleges.length > 0 && (
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem' }}>
                <Building2 size={20} color="var(--primary)" /> Notable Colleges in Tamil Nadu
              </h3>
              <div className="chip-list">
                {colleges.map((c) => <span key={c} className="badge badge-blue">{c}</span>)}
              </div>
            </div>
          )}

          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', background: 'var(--gradient-soft)' }}>
            <div>
              <h3>See how well this course matches your profile</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Run our recommender using your 12th group and career interest.</p>
            </div>
            <Link to="/recommend" className="btn btn-primary">
              <Sparkles size={16} /> Check Match Score
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
