import React, { useEffect, useState } from 'react';
import { getTaskStats } from '../services/taskService';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getTaskStats();
        setStats(data);
      } catch (err) {
        setError('Unable to load dashboard statistics.');
      }
    };
    loadStats();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1>Dashboard</h1>
          <p className="text-muted">Track your tasks and productivity metrics.</p>
        </div>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      {stats ? (
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card border-primary shadow-sm p-3">
              <h5>Total Tasks</h5>
              <p className="display-6 mb-0">{stats.total}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-warning shadow-sm p-3">
              <h5>Pending</h5>
              <p className="display-6 mb-0">{stats.pending}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-info shadow-sm p-3">
              <h5>In Progress</h5>
              <p className="display-6 mb-0">{stats.inProgress}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-success shadow-sm p-3">
              <h5>Completed</h5>
              <p className="display-6 mb-0">{stats.completed}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-danger shadow-sm p-3">
              <h5>High Priority</h5>
              <p className="display-6 mb-0">{stats.highPriority}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-secondary shadow-sm p-3">
              <h5>Medium / Low</h5>
              <p className="mb-0">Medium: {stats.mediumPriority}</p>
              <p className="mb-0">Low: {stats.lowPriority}</p>
            </div>
          </div>
        </div>
      ) : (
        <div>Loading statistics...</div>
      )}
    </div>
  );
};

export default DashboardPage;
