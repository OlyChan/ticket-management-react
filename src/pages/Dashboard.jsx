import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTickets } from '../utils/localStorage';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    closed: 0
  });
  const { user } = useAuth();

  useEffect(() => {
    const tickets = getTickets();
    
    const newStats = {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in_progress').length,
      closed: tickets.filter(t => t.status === 'closed').length
    };

    setStats(newStats);
  }, []);

  const statCards = [
    {
      title: 'Total Tickets',
      value: stats.total,
      icon: '🎫',
      color: 'blue',
      description: 'All tickets in the system'
    },
    {
      title: 'Open Tickets',
      value: stats.open,
      icon: '🟢',
      color: 'green',
      description: 'Tickets awaiting action'
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      icon: '🟡',
      color: 'amber',
      description: 'Tickets being worked on'
    },
    {
      title: 'Resolved Tickets',
      value: stats.closed,
      icon: '✅',
      color: 'gray',
      description: 'Completed tickets'
    }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Welcome back, {user?.name}! 👋</h1>
            <p className="dashboard-subtitle">
              Here's your ticket information
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {statCards.map((stat, index) => (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <h3 className="stat-title">{stat.title}</h3>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-description">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2 className="section-title">Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/tickets" className="action-card">
              <div className="action-icon">📋</div>
              <div className="action-content">
                <h3>View All Tickets</h3>
                <p>Browse and manage all tickets</p>
              </div>
              <span className="action-arrow">→</span>
            </Link>

            <Link to="/tickets?action=create" className="action-card">
              <div className="action-icon">➕</div>
              <div className="action-content">
                <h3>Create New Ticket</h3>
                <p>Add a new ticket to the system</p>
              </div>
              <span className="action-arrow">→</span>
            </Link>

            <Link to="/tickets?filter=open" className="action-card">
              <div className="action-icon">🔍</div>
              <div className="action-content">
                <h3>View Open Tickets</h3>
                <p>See all tickets awaiting action</p>
              </div>
              <span className="action-arrow">→</span>
            </Link>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default Dashboard;
