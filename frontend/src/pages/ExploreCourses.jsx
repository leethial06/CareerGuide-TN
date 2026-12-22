import { useEffect, useState, useCallback } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import { TWELFTH_GROUPS } from '../constants/options';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ExploreCourses() {
  const [courses, setCourses] = useState([]);
  const [meta, setMeta] = useState({ categories: [], durations: [] });
  const [filters, setFilters] = useState({ search: '', category: '', group: '', duration: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/courses/meta').then((res) => setMeta(res.data)).catch(() => {});
  }, []);

  const fetchCourses = useCallback(async (activeFilters) => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (activeFilters.search.trim()) params.search = activeFilters.search.trim();
      if (activeFilters.category) params.category = activeFilters.category;
      if (activeFilters.group) params.group = activeFilters.group;
      if (activeFilters.duration) params.duration = activeFilters.duration;
      const res = await api.get('/courses', { params });
      setCourses(res.data.courses || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load courses.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchCourses(filters), 250);
    return () => clearTimeout(timer);
  }, [filters, fetchCourses]);

  const resetFilters = () => setFilters({ search: '', category: '', group: '', duration: '' });

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Explore Courses</h1>
          <p>Search and filter undergraduate programs available across Tamil Nadu by 12th group, category, and duration.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="filter-bar" style={{ marginBottom: 0 }}>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="input"
                  style={{ paddingLeft: '2.3rem' }}
                  placeholder="Search course, skill, career, or college..."
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                />
              </div>

              <select
                className="select"
                value={filters.group}
                onChange={(e) => setFilters((f) => ({ ...f, group: e.target.value }))}
              >
                <option value="">All 12th Groups</option>
                {TWELFTH_GROUPS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>

              <select
                className="select"
                value={filters.category}
                onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
              >
                <option value="">All Categories</option>
                {meta.categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <select
                className="select"
                value={filters.duration}
                onChange={(e) => setFilters((f) => ({ ...f, duration: e.target.value }))}
              >
                <option value="">Any Duration</option>
                {meta.durations.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <button className="btn btn-secondary" onClick={resetFilters} title="Clear filters">
                <RotateCcw size={15} /> Reset
              </button>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <LoadingSpinner label="Searching courses..." />
          ) : courses.length === 0 ? (
            <div className="empty-state">
              <h3 style={{ marginBottom: '0.4rem' }}>No courses matched your filters</h3>
              <p style={{ marginBottom: '1rem' }}>Try clearing a filter or broadening your search query.</p>
              <button className="btn btn-primary btn-sm" onClick={resetFilters}>Reset Filters</button>
            </div>
          ) : (
            <>
              <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Showing <strong>{courses.length}</strong> course{courses.length === 1 ? '' : 's'}
              </p>
              <div className="grid-3">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
