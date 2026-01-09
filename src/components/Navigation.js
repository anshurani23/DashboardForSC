import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>SC Node</h1>
          <span className="nav-subtitle">Sovereign Circle Node Management</span>
        </div>
        <div className="nav-links">
          <Link 
            to="/node-dashboard" 
            className={location.pathname === '/node-dashboard' ? 'active' : ''}
          >
            Node Dashboard
          </Link>
          <Link 
            to="/cluster-dashboard" 
            className={location.pathname === '/cluster-dashboard' ? 'active' : ''}
          >
            Cluster Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
