
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard({ setIsAdminLoggedIn }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    alert('Logged out successfully!');
    navigate('/');
  };

  return (
    <div className="dashboard">

      <h1>Admin Dashboard</h1>

      <p>Welcome, Admin!</p>

      <div className="dashboard-buttons">

        <Link to="/add-event">
          <button>Add Event</button>
        </Link>

        <Link to="/">
          <button>View Events</button>
        </Link>

        <Link to="/registration-list">
          <button>View Registrations</button>
        </Link>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default AdminDashboard;
