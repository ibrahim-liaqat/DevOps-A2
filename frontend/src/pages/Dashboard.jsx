import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const STATUSES = ['todo', 'in-progress', 'done'];

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`);
      setTasks(res.data);
    } catch {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      const res = await axios.post(`${API_URL}/tasks`, { title, description });
      setTasks((prev) => [res.data, ...prev]);
      setTitle('');
      setDescription('');
    } catch {
      setError('Failed to add task.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axios.patch(`${API_URL}/tasks/${id}`, { status });
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch {
      setError('Failed to update task.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError('Failed to delete task.');
    }
  };

  const tasksByStatus = STATUSES.reduce((acc, s) => {
    acc[s] = tasks.filter((t) => t.status === s);
    return acc;
  }, {});

  const stats = [
    { label: 'Total', value: tasks.length, color: '#6C63FF' },
    { label: 'To Do', value: tasksByStatus['todo'].length, color: '#F59E0B' },
    { label: 'In Progress', value: tasksByStatus['in-progress'].length, color: '#6C63FF' },
    { label: 'Done', value: tasksByStatus['done'].length, color: '#10B981' },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1>Welcome, <span className="gradient-text">{user?.name}</span> 👋</h1>
          <p>Manage your tasks and stay productive.</p>
        </div>
      </div>

      {error && <div className="dash-error">{error}</div>}

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label} style={{ '--accent-color': s.color }}>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Add Task Form */}
      <div className="add-task-section">
        <h2>➕ Add New Task</h2>
        <form onSubmit={handleAddTask} className="add-task-form">
          <input
            id="task-title"
            type="text"
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            id="task-desc"
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" id="add-task-btn" className="add-btn" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Task'}
          </button>
        </form>
      </div>

      {/* Kanban Board */}
      <div className="kanban-board">
        {STATUSES.map((status) => (
          <div className="kanban-column" key={status}>
            <div className="column-header">
              <span className={`status-dot status-dot-${status}`} />
              <h3>{status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}</h3>
              <span className="task-count">{tasksByStatus[status].length}</span>
            </div>
            <div className="task-list">
              {loading ? (
                <div className="task-skeleton" />
              ) : tasksByStatus[status].length === 0 ? (
                <div className="empty-col">No tasks here</div>
              ) : (
                tasksByStatus[status].map((task) => (
                  <div className="task-card" key={task._id}>
                    <div className="task-card-header">
                      <h4>{task.title}</h4>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(task._id)}
                        title="Delete"
                      >✕</button>
                    </div>
                    {task.description && <p className="task-desc">{task.description}</p>}
                    <select
                      className="status-select"
                      value={task.status}
                      onChange={(e) => handleStatusChange(task._id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s === 'in-progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
