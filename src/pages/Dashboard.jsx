import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

function Dashboard() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="auth-page">
        <div className="card auth-card">
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <span className="loading-spinner" style={{ borderColor: '#f5b031', borderTopColor: '#238b99' }}></span>
            <p style={{ marginTop: '16px', color: '#0d3d2d' }}>Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  const initials = user.username ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <div className="container">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Welcome back, {user.username || 'User'}!</p>

      <div className="card">
        <div className="profile-card">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-info">
            <h3>{user.username || 'Unknown User'}</h3>
            <p>Email: {user.email || 'Not available'}</p>
            <p>Role: <span className="profile-badge">{user.role || 'USER'}</span></p>
            {user._id && <p style={{ marginTop: '12px', fontSize: '14px', color: '#9ca3af' }}>ID: {user._id}</p>}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '16px', color: '#111827' }}>Account Actions</h3>
        <button onClick={logout} className="btn btn-danger">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
