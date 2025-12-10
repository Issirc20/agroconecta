import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { USER_ROLES } from './utils/constants';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// Placeholder Dashboard Components (we'll create these next)
function ProducerDashboard() {
  return <div className="container" style={{ padding: '2rem' }}><h1>Dashboard del Productor</h1><p>En construcción...</p></div>;
}

function BuyerDashboard() {
  return <div className="container" style={{ padding: '2rem' }}><h1>Dashboard del Comprador</h1><p>En construcción...</p></div>;
}

function ExporterDashboard() {
  return <div className="container" style={{ padding: '2rem' }}><h1>Dashboard del Exportador</h1><p>En construcción...</p></div>;
}

function AdminDashboard() {
  return <div className="container" style={{ padding: '2rem' }}><h1>Dashboard del Administrador</h1><p>En construcción...</p></div>;
}

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }) {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid #e5e7eb', borderTopColor: '#22c55e', borderRadius: '50%' }}></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && profile && !allowedRoles.includes(profile.tipo_usuario)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// Dashboard Router - redirects to appropriate dashboard based on role
function DashboardRouter() {
  const { profile } = useAuth();

  if (!profile) return null;

  switch (profile.tipo_usuario) {
    case USER_ROLES.PRODUCTOR:
      return <ProducerDashboard />;
    case USER_ROLES.COMPRADOR:
      return <BuyerDashboard />;
    case USER_ROLES.EXPORTADOR:
      return <ExporterDashboard />;
    case USER_ROLES.ADMIN:
      return <AdminDashboard />;
    default:
      return <Navigate to="/" replace />;
  }
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardRouter />
              </ProtectedRoute>
            }
          />

          {/* Producer Routes */}
          <Route
            path="/producer/*"
            element={
              <ProtectedRoute allowedRoles={[USER_ROLES.PRODUCTOR]}>
                <ProducerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Buyer Routes */}
          <Route
            path="/buyer/*"
            element={
              <ProtectedRoute allowedRoles={[USER_ROLES.COMPRADOR]}>
                <BuyerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Exporter Routes */}
          <Route
            path="/exporter/*"
            element={
              <ProtectedRoute allowedRoles={[USER_ROLES.EXPORTADOR]}>
                <ExporterDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
