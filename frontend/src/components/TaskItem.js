import React from 'react';

function TaskItem({ task, onToggleComplete, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        {/* Checkbox to mark complete/incomplete */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task._id, task.completed)}
          className="task-checkbox"
        />
        
        {/* Task title */}
        <span className="task-title">{task.title}</span>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(task._id)}
        className="btn-delete"
        title="Delete task"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskItem;