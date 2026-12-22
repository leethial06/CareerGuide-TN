import { Link } from 'react-router-dom';
import { Compass, Database, Cpu, Shield, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>About CareerGuide TN</h1>
          <p>
            A full-stack career guidance platform built to help Tamil Nadu 12th-standard graduates make informed college course decisions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ marginBottom: '1.8rem' }}>
            <h2 style={{ marginBottom: '0.6rem' }}>Our Mission</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Choosing the right degree after +2 is one of the most impactful choices a student makes. CareerGuide TN simplifies this process by combining Tamil Nadu HSC group eligibility rules with interest-based scoring across Engineering, Medicine, Healthcare, Science, Agriculture, Commerce, Law, Management, Design, Arts, and Media.
            </p>
          </div>

          <div className="grid-2" style={{ marginBottom: '1.8rem' }}>
            <div className="card">
              <div className="feature-icon"><Cpu size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>Match Score Algorithm</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Courses are first filtered strictly by 12th group eligibility. Each eligible course receives a weighted match score (up to 99%) combining primary/secondary career interest alignment, keyword relevance across career opportunities, and group focus.
              </p>
            </div>
            <div className="card">
              <div className="feature-icon"><Database size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>Real-Time MySQL Data</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Every course, student profile, dashboard metric, and recommendation session is stored and queried live from MySQL through a Python Flask REST API. No hardcoded statistics or fake responses.
              </p>
            </div>
            <div className="card">
              <div className="feature-icon"><Shield size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>Secure Architecture</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Passwords are stored with salted PBKDF2-SHA256 hashes, SQL queries are strictly parameterized to prevent injection, and protected endpoints use signed JWT authentication with role checks.
              </p>
            </div>
            <div className="card">
              <div className="feature-icon"><Compass size={24} /></div>
              <h3 style={{ marginBottom: '0.4rem' }}>Tamil Nadu Focus</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Includes pathways connected to TNEA, NEET UG, TNAU, NATA, and top institutions like CEG Anna University, MIT Chennai, Madras Medical College, PSG Tech, Loyola College, and TNAU Coimbatore.
              </p>
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center', background: 'var(--gradient-soft)' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Ready to discover your best-fit degree?</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Takes less than 30 seconds to get personalized recommendations.
            </p>
            <Link to="/recommend" className="btn btn-primary">
              Start Career Advisor <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
