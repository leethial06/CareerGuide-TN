import { useEffect, useState, useCallback } from 'react';
import { Users, BookOpen, Sparkles, TrendingUp, Plus, Pencil, Trash2, Search } from 'lucide-react';
import api, { getErrorMessage } from '../api/client';
import { TWELFTH_GROUPS, CAREER_INTERESTS, COURSE_CATEGORIES } from '../constants/options';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

const EMPTY_COURSE = {
  name: '',
  code: '',
  category: COURSE_CATEGORIES[0],
  degree_type: 'Undergraduate',
  duration: '4 Years',
  eligible_groups: 'Bio-Maths,Computer Science-Maths',
  interests: 'Technology & Software',
  avg_salary: '₹4 - 12 LPA',
  career_opportunities: '',
  top_tn_colleges: '',
  description: '',
};

const EMPTY_STUDENT = {
  name: '',
  email: '',
  password: '',
  twelfth_group: TWELFTH_GROUPS[0],
  career_interest: CAREER_INTERESTS[0],
};

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const [studentSearch, setStudentSearch] = useState('');
  const [courseSearch, setCourseSearch] = useState('');

  const [courseModal, setCourseModal] = useState(null); // null | { mode: 'add'|'edit', data }
  const [studentModal, setStudentModal] = useState(null);
  const [saving, setSaving] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, stuRes, crsRes, recRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/students'),
        api.get('/courses'),
        api.get('/recommendations'),
      ]);
      setStats(statsRes.data);
      setStudents(stuRes.data.students || []);
      setCourses(crsRes.data.courses || []);
      setRecs(recRes.data.recommendations || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load dashboard data.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { mode, data } = courseModal;
      if (mode === 'add') {
        await api.post('/courses', data);
        showToast('Course added successfully.');
      } else {
        await api.put(`/courses/${data.id}`, data);
        showToast('Course updated successfully.');
      }
      setCourseModal(null);
      await loadAll();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCourse = async (course) => {
    if (!window.confirm(`Delete "${course.name}"? This also removes linked recommendation rows.`)) return;
    try {
      await api.delete(`/courses/${course.id}`);
      showToast('Course deleted.');
      await loadAll();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleSaveStudent = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { mode, data } = studentModal;
      if (mode === 'add') {
        await api.post('/students', data);
        showToast('Student added successfully.');
      } else {
        const payload = { ...data };
        if (!payload.password) delete payload.password;
        await api.put(`/students/${data.id}`, payload);
        showToast('Student updated successfully.');
      }
      setStudentModal(null);
      await loadAll();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteStudent = async (student) => {
    if (!window.confirm(`Delete student "${student.name}"?`)) return;
    try {
      await api.delete(`/students/${student.id}`);
      showToast('Student deleted.');
      await loadAll();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const filteredStudents = students.filter((s) =>
    `${s.name} ${s.email} ${s.twelfth_group} ${s.career_interest}`.toLowerCase().includes(studentSearch.toLowerCase())
  );
  const filteredCourses = courses.filter((c) =>
    `${c.name} ${c.code} ${c.category} ${c.eligible_groups}`.toLowerCase().includes(courseSearch.toLowerCase())
  );

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Live MySQL analytics and full CRUD management for students, college courses, and recommendation logs.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <LoadingSpinner label="Loading live dashboard metrics..." />
          ) : (
            <>
              <div className="grid-4" style={{ marginBottom: '1.8rem' }}>
                <div className="card stat-card">
                  <div className="feature-icon" style={{ margin: 0 }}><Users size={22} /></div>
                  <div>
                    <div className="stat-card-value">{stats?.total_students ?? 0}</div>
                    <div className="stat-card-label">Registered Students</div>
                  </div>
                </div>
                <div className="card stat-card">
                  <div className="feature-icon" style={{ margin: 0 }}><BookOpen size={22} /></div>
                  <div>
                    <div className="stat-card-value">{stats?.total_courses ?? 0}</div>
                    <div className="stat-card-label">Active Courses</div>
                  </div>
                </div>
                <div className="card stat-card">
                  <div className="feature-icon" style={{ margin: 0 }}><Sparkles size={22} /></div>
                  <div>
                    <div className="stat-card-value">{stats?.total_recommendation_runs ?? 0}</div>
                    <div className="stat-card-label">Recommendation Runs</div>
                  </div>
                </div>
                <div className="card stat-card">
                  <div className="feature-icon" style={{ margin: 0 }}><TrendingUp size={22} /></div>
                  <div>
                    <div className="stat-card-value">{stats?.average_match_score ?? 0}%</div>
                    <div className="stat-card-label">Avg. Match Score</div>
                  </div>
                </div>
              </div>

              <div className="tabs" style={{ maxWidth: '520px' }}>
                <button className={`tab-btn ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
                <button className={`tab-btn ${tab === 'students' ? 'active' : ''}`} onClick={() => setTab('students')}>Students ({students.length})</button>
                <button className={`tab-btn ${tab === 'courses' ? 'active' : ''}`} onClick={() => setTab('courses')}>Courses ({courses.length})</button>
                <button className={`tab-btn ${tab === 'recs' ? 'active' : ''}`} onClick={() => setTab('recs')}>History ({recs.length})</button>
              </div>

              {tab === 'overview' && (
                <div className="grid-2">
                  <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>Courses by Category</h3>
                    {(stats?.category_breakdown || []).map((row) => {
                      const pct = stats.total_courses ? Math.round((row.count / stats.total_courses) * 100) : 0;
                      return (
                        <div key={row.category} style={{ marginBottom: '0.75rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                            <span>{row.category}</span>
                            <strong>{row.count}</strong>
                          </div>
                          <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>Students by 12th Group</h3>
                    {(stats?.group_breakdown || []).length === 0 ? (
                      <p style={{ color: 'var(--text-muted)' }}>No students registered yet.</p>
                    ) : (
                      stats.group_breakdown.map((row) => {
                        const pct = stats.total_students ? Math.round((row.count / stats.total_students) * 100) : 0;
                        return (
                          <div key={row.twelfth_group} style={{ marginBottom: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                              <span>{row.twelfth_group}</span>
                              <strong>{row.count}</strong>
                            </div>
                            <div className="progress-track">
                              <div className="progress-fill" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })
                    )}

                    <h3 style={{ margin: '1.5rem 0 0.75rem' }}>Top Recommended Courses</h3>
                    {(stats?.top_recommended_courses || []).length === 0 ? (
                      <p style={{ color: 'var(--text-muted)' }}>No recommendations generated yet.</p>
                    ) : (
                      stats.top_recommended_courses.map((tc) => (
                        <div key={tc.code} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', padding: '0.4rem 0', borderBottom: '1px solid var(--border)' }}>
                          <span>{tc.name}</span>
                          <span className="badge badge-green">{tc.rec_count} recs • {tc.avg_score}%</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {tab === 'students' && (
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1rem' }}>
                    <div style={{ position: 'relative', flex: '1', minWidth: '220px', maxWidth: '360px' }}>
                      <Search size={15} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        className="input"
                        style={{ paddingLeft: '2.2rem' }}
                        placeholder="Search students..."
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                      />
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => setStudentModal({ mode: 'add', data: { ...EMPTY_STUDENT } })}>
                      <Plus size={16} /> Add Student
                    </button>
                  </div>

                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>12th Group</th>
                          <th>Interest</th>
                          <th>Runs</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.length === 0 ? (
                          <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No students found.</td></tr>
                        ) : (
                          filteredStudents.map((s) => (
                            <tr key={s.id}>
                              <td><strong>{s.name}</strong></td>
                              <td>{s.email}</td>
                              <td><span className="badge badge-purple">{s.twelfth_group}</span></td>
                              <td>{s.career_interest}</td>
                              <td>{s.recommendation_runs ?? 0}</td>
                              <td>
                                <div style={{ display: 'flex', gap: '0.35rem' }}>
                                  <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setStudentModal({ mode: 'edit', data: { ...s, password: '' } })}
                                    title="Edit student"
                                  >
                                    <Pencil size={14} />
                                  </button>
                                  <button className="btn btn-danger btn-sm" onClick={() => handleDeleteStudent(s)} title="Delete student">
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {tab === 'courses' && (
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1rem' }}>
                    <div style={{ position: 'relative', flex: '1', minWidth: '220px', maxWidth: '360px' }}>
                      <Search size={15} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        className="input"
                        style={{ paddingLeft: '2.2rem' }}
                        placeholder="Search courses..."
                        value={courseSearch}
                        onChange={(e) => setCourseSearch(e.target.value)}
                      />
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => setCourseModal({ mode: 'add', data: { ...EMPTY_COURSE } })}>
                      <Plus size={16} /> Add Course
                    </button>
                  </div>

                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Code</th>
                          <th>Course Name</th>
                          <th>Category</th>
                          <th>Duration</th>
                          <th>Salary</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCourses.map((c) => (
                          <tr key={c.id}>
                            <td><span className="badge badge-blue">{c.code}</span></td>
                            <td><strong>{c.name}</strong></td>
                            <td>{c.category}</td>
                            <td>{c.duration}</td>
                            <td>{c.avg_salary}</td>
                            <td>
                              <div style={{ display: 'flex', gap: '0.35rem' }}>
                                <button
                                  className="btn btn-secondary btn-sm"
                                  onClick={() => setCourseModal({ mode: 'edit', data: { ...c } })}
                                  title="Edit course"
                                >
                                  <Pencil size={14} />
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDeleteCourse(c)} title="Delete course">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {tab === 'recs' && (
                <div className="card">
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Student</th>
                          <th>12th Group</th>
                          <th>Interest</th>
                          <th>Recommended Course</th>
                          <th>Match</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recs.length === 0 ? (
                          <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No recommendations recorded yet.</td></tr>
                        ) : (
                          recs.map((r) => (
                            <tr key={r.id}>
                              <td><strong>{r.student_name}</strong><div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{r.student_email}</div></td>
                              <td>{r.twelfth_group}</td>
                              <td>{r.career_interest}</td>
                              <td>{r.course_name}</td>
                              <td><span className="badge badge-green">{r.match_score}%</span></td>
                              <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{new Date(r.created_at).toLocaleDateString()}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {courseModal && (
        <Modal
          title={courseModal.mode === 'add' ? 'Add New Course' : 'Edit Course'}
          onClose={() => setCourseModal(null)}
        >
          <form onSubmit={handleSaveCourse}>
            <div className="form-grid">
              <div className="form-group">
                <label>Course Name</label>
                <input className="input" required value={courseModal.data.name} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, name: e.target.value } }))} />
              </div>
              <div className="form-group">
                <label>Course Code</label>
                <input className="input" required value={courseModal.data.code} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, code: e.target.value } }))} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select className="select" value={courseModal.data.category} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, category: e.target.value } }))}>
                  {COURSE_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Duration</label>
                <input className="input" required value={courseModal.data.duration} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, duration: e.target.value } }))} />
              </div>
              <div className="form-group">
                <label>Degree Type</label>
                <input className="input" value={courseModal.data.degree_type} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, degree_type: e.target.value } }))} />
              </div>
              <div className="form-group">
                <label>Average Salary</label>
                <input className="input" value={courseModal.data.avg_salary} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, avg_salary: e.target.value } }))} />
              </div>
            </div>
            <div className="form-group">
              <label>Eligible 12th Groups (comma-separated)</label>
              <input className="input" required value={courseModal.data.eligible_groups} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, eligible_groups: e.target.value } }))} />
            </div>
            <div className="form-group">
              <label>Career Interests (comma-separated)</label>
              <input className="input" required value={courseModal.data.interests} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, interests: e.target.value } }))} />
            </div>
            <div className="form-group">
              <label>Career Opportunities</label>
              <input className="input" required value={courseModal.data.career_opportunities} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, career_opportunities: e.target.value } }))} />
            </div>
            <div className="form-group">
              <label>Top Tamil Nadu Colleges</label>
              <input className="input" value={courseModal.data.top_tn_colleges || ''} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, top_tn_colleges: e.target.value } }))} />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea className="textarea" required value={courseModal.data.description} onChange={(e) => setCourseModal((m) => ({ ...m, data: { ...m.data, description: e.target.value } }))} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setCourseModal(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Course'}</button>
            </div>
          </form>
        </Modal>
      )}

      {studentModal && (
        <Modal
          title={studentModal.mode === 'add' ? 'Add New Student' : 'Edit Student'}
          onClose={() => setStudentModal(null)}
        >
          <form onSubmit={handleSaveStudent}>
            <div className="form-group">
              <label>Full Name</label>
              <input className="input" required value={studentModal.data.name} onChange={(e) => setStudentModal((m) => ({ ...m, data: { ...m.data, name: e.target.value } }))} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="input" required value={studentModal.data.email} onChange={(e) => setStudentModal((m) => ({ ...m, data: { ...m.data, email: e.target.value } }))} />
            </div>
            <div className="form-group">
              <label>{studentModal.mode === 'add' ? 'Password' : 'New Password (leave blank to keep current)'}</label>
              <input
                type="password"
                className="input"
                required={studentModal.mode === 'add'}
                value={studentModal.data.password}
                onChange={(e) => setStudentModal((m) => ({ ...m, data: { ...m.data, password: e.target.value } }))}
              />
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>12th Group</label>
                <select className="select" value={studentModal.data.twelfth_group} onChange={(e) => setStudentModal((m) => ({ ...m, data: { ...m.data, twelfth_group: e.target.value } }))}>
                  {TWELFTH_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Career Interest</label>
                <select className="select" value={studentModal.data.career_interest} onChange={(e) => setStudentModal((m) => ({ ...m, data: { ...m.data, career_interest: e.target.value } }))}>
                  {CAREER_INTERESTS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setStudentModal(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Student'}</button>
            </div>
          </form>
        </Modal>
      )}

      <Toast toast={toast} />
    </>
  );
}
