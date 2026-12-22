import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: '#fff' }}>CareerGuide TN</strong> — Empowering Tamil Nadu 12th-standard graduates to choose the right college course.
        </div>
        <div className="footer-links">
          <Link to="/courses">Courses</Link>
          <Link to="/recommend">Advisor</Link>
          <Link to="/about">About</Link>
          <Link to="/admin/login">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
