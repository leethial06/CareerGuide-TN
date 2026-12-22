import { Link } from 'react-router-dom';
import { Clock, Briefcase, ArrowRight } from 'lucide-react';

export default function CourseCard({ course, showScore = false }) {
  const groups = (course.eligible_groups || '').split(',').map((g) => g.trim()).filter(Boolean);

  return (
    <article className="card card-hover course-card">
      <div className="course-card-top">
        <div className="chip-list">
          <span className="badge badge-purple">{course.category}</span>
          <span className="badge badge-blue">{course.code}</span>
        </div>
        {showScore && course.match_score !== undefined && (
          <div className="score-ring" title="Compatibility Match Score">
            <span>{course.match_score}%</span>
            <small>MATCH</small>
          </div>
        )}
      </div>

      <h3>{course.name}</h3>

      <div className="course-meta">
        <span><Clock size={14} /> {course.duration}</span>
        <span><Briefcase size={14} /> {course.avg_salary || 'Varies'}</span>
      </div>

      <p className="course-card-desc">
        {showScore && course.reason ? course.reason : course.description}
      </p>

      <div className="chip-list" style={{ marginBottom: '0.85rem' }}>
        {groups.slice(0, 3).map((g) => (
          <span key={g} className="badge badge-green">{g}</span>
        ))}
        {groups.length > 3 && <span className="badge badge-blue">+{groups.length - 3}</span>}
      </div>

      <div className="course-card-footer">
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {course.degree_type || 'Undergraduate'}
        </span>
        <Link to={`/courses/${course.id}`} className="btn btn-secondary btn-sm">
          Details <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
