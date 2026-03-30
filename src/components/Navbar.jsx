import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <HeartHandshake size={32} className="logo-icon" />
          <span className="logo-text">Samaritan<span className="logo-highlight">Hub</span></span>
        </Link>
        
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/donate" className={`nav-link ${location.pathname === '/donate' ? 'active' : ''}`}>Donor Portal</Link>
          <Link to="/seek-help" className={`nav-link ${location.pathname === '/seek-help' ? 'active' : ''}`}>Seek Help</Link>
        </div>

        <div className="nav-actions">
           <div className="gov-badge">
             <ShieldCheck size={16} />
             <span>Verified Portal</span>
           </div>
           <Link to="/login" className="auth-btn btn-primary">
             <User size={18} />
             <span>Login</span>
           </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
