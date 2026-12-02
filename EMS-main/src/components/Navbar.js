
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isAdminLoggedIn, setIsAdminLoggedIn }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    alert('Logged out successfully!');
    navigate('/');
  };

  return (
    <nav className="navbar">

      <h2>Event Management</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        {isAdminLoggedIn ? (

          <>
            <Link to="/admin-dashboard">Dashboard</Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>

        ) : (

          <Link to="/admin-login">Admin Login</Link>

        )}

      </div>

    </nav>
  );
}

export default Navbar;
