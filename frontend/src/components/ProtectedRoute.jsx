import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ role, redirectTo = '/login', children }) {
  const { user, checking } = useAuth();

  if (checking) {
    return <LoadingSpinner label="Checking session..." />;
  }
  if (!user || (role && user.role !== role)) {
    return <Navigate to={redirectTo} replace />;
  }
  return children;
}
