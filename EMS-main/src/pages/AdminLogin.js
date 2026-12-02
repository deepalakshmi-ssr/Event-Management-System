import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import './AdminLogin.css';

function AdminLogin({ setIsAdminLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post('/admin/login', {
        username,
        password
      });

      if (response.data.success) {
        setIsAdminLoggedIn(true);
        alert('Login Successful!');
        navigate('/admin-dashboard');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Admin Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;
