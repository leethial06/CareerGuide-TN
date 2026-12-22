import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import ExploreCourses from './pages/ExploreCourses';
import CourseDetail from './pages/CourseDetail';
import StudentAuth from './pages/StudentAuth';
import RecommendForm from './pages/RecommendForm';
import Results from './pages/Results';
import History from './pages/History';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<ExploreCourses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/recommend" element={<RecommendForm />} />
          <Route path="/results/:sessionId" element={<Results />} />
          <Route path="/login" element={<StudentAuth initialMode="login" />} />
          <Route path="/register" element={<StudentAuth initialMode="register" />} />
          <Route
            path="/history"
            element={
              <ProtectedRoute role="student" redirectTo="/login">
                <History />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin" redirectTo="/admin/login">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
