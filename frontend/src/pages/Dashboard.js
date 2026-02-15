import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import TaskItem from '../components/TaskItem';

function Dashboard() {
  const navigate = useNavigate();
  
  // State for tasks
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch tasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch all tasks from API
  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error(err);
    }
  };

  // Add new task
  const handleAddTask = async (e) => {
    e.preventDefault();
    
    // Validate input
    if (!newTaskTitle.trim()) {
      setError('Task title cannot be empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Call API to create task
      const response = await api.post('/tasks', { title: newTaskTitle });
      
      // Add new task to the list
      setTasks([...tasks, response.data]);
      
      // Clear input field
      setNewTaskTitle('');
    } catch (err) {
      setError('Failed to add task');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Toggle task completion
  const handleToggleComplete = async (taskId, currentStatus) => {
    try {
      // Call API to update task
      const response = await api.put(`/tasks/${taskId}`, {
        completed: !currentStatus
      });
      
      // Update task in the list
      setTasks(tasks.map(task => 
        task._id === taskId ? response.data : task
      ));
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    try {
      // Call API to delete task
      await api.delete(`/tasks/${taskId}`);
      
      // Remove task from the list
      setTasks(tasks.filter(task => task._id !== taskId));
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  // Logout function
  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem('token');
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Task Manager</h1>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="add-task-form">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="task-input"
          />
          <button type="submit" className="btn-add" disabled={loading}>
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </form>

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Task List */}
        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Add one to get started!</p>
          ) : (
            tasks.map(task => (
              <TaskItem
                key={task._id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>

        {/* Task Stats */}
        <div className="task-stats">
          <p>Total Tasks: {tasks.length}</p>
          <p>Completed: {tasks.filter(t => t.completed).length}</p>
          <p>Pending: {tasks.filter(t => !t.completed).length}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;