import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTasks, deleteTask } from '../services/taskService';
import Notification from '../components/Notification';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      const data = await getTasks(filters);
      setTasks(data);
    } catch (err) {
      setError('Unable to load tasks.');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    await loadTasks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      setMessage('Task deleted successfully.');
      loadTasks();
    } catch (err) {
      setError('Unable to delete task.');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1>All Tasks</h1>
          <p className="text-muted">Manage your tasks and update their status.</p>
        </div>
        <Link to="/tasks/new" className="btn btn-success">
          Create Task
        </Link>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <form className="row g-3" onSubmit={handleSearch}>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search by title"
              />
            </div>
            <div className="col-md-3">
              <select className="form-select" name="status" value={filters.status} onChange={handleFilterChange}>
                <option value="">Filter by Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select" name="priority" value={filters.priority} onChange={handleFilterChange}>
                <option value="">Filter by Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-primary">
                Apply
              </button>
            </div>
          </form>
        </div>
      </div>

      <Notification type={message ? 'success' : 'danger'} message={message || error} />
      {tasks.length === 0 ? (
        <div className="alert alert-info">No tasks found. Create a new task to get started.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id}>
                  <td>{task.title}</td>
                  <td>{task.priority}</td>
                  <td>{task.status}</td>
                  <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                  <td>{new Date(task.createdAt).toLocaleDateString()}</td>
                  <td>
                    <Link className="btn btn-sm btn-outline-primary me-2" to={`/tasks/${task._id}/edit`}>
                      Edit
                    </Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(task._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
