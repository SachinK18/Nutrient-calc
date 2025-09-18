import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="logo">🧬</span>
        <span className="brand-name">NutriAI</span>
      </div>
      
      {user ? (
        <div className="nav-user">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <div className="nav-links">
          <a href="/login" className="nav-link">Login</a>
          <a href="/signup" className="nav-link">Sign Up</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
