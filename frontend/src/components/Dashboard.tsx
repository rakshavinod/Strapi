import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <h1 className="dashboard-title">Dashboard</h1>
          <div className="user-menu">
            <span className="user-greeting">Welcome, {user?.username}!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="welcome-card">
            <h2>Welcome to your Dashboard!</h2>
            <p>You have successfully logged in to the application.</p>
          </div>

          <div className="user-info-card">
            <h3>User Information</h3>
            <div className="user-details">
              <div className="user-detail">
                <strong>Username:</strong> {user?.username}
              </div>
              <div className="user-detail">
                <strong>Email:</strong> {user?.email}
              </div>
              <div className="user-detail">
                <strong>Account Status:</strong> 
                <span className={`status ${user?.confirmed ? 'confirmed' : 'pending'}`}>
                  {user?.confirmed ? 'Confirmed' : 'Pending Confirmation'}
                </span>
              </div>
              <div className="user-detail">
                <strong>User ID:</strong> {user?.id}
              </div>
            </div>
          </div>

          <div className="actions-card">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-button primary">
                Update Profile
              </button>
              <button className="action-button secondary">
                Change Password
              </button>
              <button className="action-button secondary">
                View Settings
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;