import { useState } from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="dashboard-container">
      <button
        className="mobile-menu-btn"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <Sidebar />
      </div>

      <MainContent />
    </div>
  );
};

export default Dashboard;