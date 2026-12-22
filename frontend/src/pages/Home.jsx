import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, Target, ShieldCheck, ArrowRight, GraduationCap } from 'lucide-react';
import api from '../api/client';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/public/stats'), api.get('/courses')])
      .then(([statsRes, coursesRes]) => {
        setStats(statsRes.data);
        setFeatured((coursesRes.data.courses || []).slice(0, 3));
      })
      .catch(() => {
        setStats(null);
        setFeatured([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-pill">
              <Sparkles size={14} /> Built for Tamil Nadu 12th Standard Students
            </div>
            <h1>Find the Right College Course &amp; Career Path After +2</h1>
            <p>
              Enter your TN HSC 12th group and career interests to receive ranked course recommendations with duration, match scores, salary outlook, and top Tamil Nadu colleges.
            </p>
            <div className="hero-actions">
              <Link to="/recommend" className="btn btn-white btn-lg">
                Get Course Recommendations <ArrowRight size={18} />
              </Link>
              <Link to="/courses" className="btn btn-outline-white btn-lg">
                Explore Courses
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            <h3 style={{ fontSize: '0.95rem', opacity: 0.9, marginBottom: '1rem', fontWeight: 600 }}>
              Live Platform Snapshot
            </h3>
            <div className="hero-stats">
              <div className="hero-stat-box">
                <div className="hero-stat-val">{stats ? stats.total_courses : '—'}</div>
                <div className="hero-stat-label">Verified Courses</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">{stats ? stats.total_categories : '—'}</div>
                <div className="hero-stat-label">Career Streams</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">{stats ? stats.total_students : '—'}</div>
                <div className="hero-stat-label">Registered Students</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">{stats ? stats.total_recommendation_runs : '—'}</div>
                <div className="hero-stat-label">Guidance Sessions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How CareerGuide TN Helps You Decide</h2>
            <p>Smart, transparent recommendations tailored to Tamil Nadu&apos;s HSC streams and counselling pathways.</p>
          </div>
          <div className="grid-3">
            <div className="card">
              <div className="feature-icon"><GraduationCap size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>1. Select Your 12th Group</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Supports Bio-Maths, CS-Maths, Pure Science, Commerce, Arts &amp; Humanities, and Vocational streams.
              </p>
            </div>
            <div className="card">
              <div className="feature-icon"><Target size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>2. Match With Interests</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Our scoring engine ranks eligible degrees by your chosen career interest, primary alignment, and future scope.
              </p>
            </div>
            <div className="card">
              <div className="feature-icon"><ShieldCheck size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>3. Track Your History</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Register a free student account to save recommendation sessions and revisit match results anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#eef1ff' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.8rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Popular Courses in Tamil Nadu</h2>
              <p style={{ color: 'var(--text-muted)' }}>Live sample from our MySQL course catalogue.</p>
            </div>
            <Link to="/courses" className="btn btn-secondary">
              <BookOpen size={16} /> View All Courses
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner label="Loading courses..." />
          ) : featured.length > 0 ? (
            <div className="grid-3">
              {featured.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Connect the Flask backend and MySQL database to view live courses.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
