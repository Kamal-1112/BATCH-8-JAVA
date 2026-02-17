import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import RootLayout from './components/Shared/RootLayout';
import MainLayout from './components/Shared/MainLayout';
import StudentLayout from './components/Shared/StudentLayout';
import StaffLayout from './components/Shared/StaffLayout';
import Dashboard from './pages/Dashboard';
import StudentDashboard from './pages/StudentDashboard';
import StaffDashboard from './pages/StaffDashboard';
import StudentResources from './pages/StudentResources';
import StudentBookings from './pages/StudentBookings';
import StudentProfile from './pages/StudentProfile';
import Users from './pages/Users';
import Resources from './pages/Resources';
import Bookings from './pages/Bookings';
import UnifiedLogin from './pages/UnifiedLogin';
import UserLogin from './pages/UserLogin';
import AdminLogin from './pages/AdminLogin';
import StaffLogin from './pages/StaffLogin';
import Register from './pages/Register';

const AppRoutes = () => {
  const location = useLocation();

  // Safely parse user from localStorage
  const getUser = () => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error("Session parse error", e);
      localStorage.removeItem('user');
      return null;
    }
  };

  const user = getUser();
  const role = user?.role;

  // Auth Check
  const isPublicRoute =
    ['/login', '/admin/login', '/staff/login'].includes(location.pathname) ||
    location.pathname.startsWith('/register');

  if (!user && !isPublicRoute) {
    return <Navigate to="/login" replace />;
  }

  const isStudent = role === 'STUDENT' || role === 'Student User';
  const isStaff = role === 'STAFF';
  const isAdmin = role === 'ADMIN';

  // Helper to select correct component based on role
  const RoleDashboard = isStudent ? StudentDashboard : isStaff ? StaffDashboard : Dashboard;
  const RoleResources = (isStudent || isStaff) ? StudentResources : Resources;
  const RoleBookings = (isStudent || isStaff) ? StudentBookings : Bookings;
  const RoleLayout = isStudent ? StudentLayout : isStaff ? StaffLayout : MainLayout;

  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* Public Routes */}
        <Route path="/login" element={<UnifiedLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/staff/login" element={<StaffLogin />} />
        <Route path="/register/:type" element={<Register />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard / Home Redirect */}
        <Route path="/" element={
          user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
        } />

        {/* Protected Layout Routes */}
        <Route element={<RoleLayout />}>
          <Route path="/dashboard" element={<RoleDashboard />} />
          <Route path="/resources" element={<RoleResources />} />
          <Route path="/bookings" element={<RoleBookings />} />

          {/* Admin Only */}
          <Route path="/users" element={
            isAdmin ? <Users /> : <Navigate to="/dashboard" replace />
          } />

          {/* Student/Staff Profile */}
          <Route path="/profile" element={
            (isStudent || isStaff) ? <StudentProfile /> : <Navigate to="/dashboard" replace />
          } />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
