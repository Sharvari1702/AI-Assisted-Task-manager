import React from 'react';
import { CheckCircle, Circle, Trash2, Pencil } from 'lucide-react';
import './TaskItem.css';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>

      {/* Checkbox */}
      <button className="check-button" onClick={() => onToggle(task.id)}>
        {task.completed ? (
          <CheckCircle size={22} className="check-icon checked" />
        ) : (
          <Circle size={22} className="check-icon" />
        )}
      </button>

      {/* Task content */}
      <div className="task-content">
        <div className="task-line-1">
          <span className={`task-title ${task.completed ? 'task-completed' : ''}`}>
            {task.title}
          </span>

          <span className="task-description">
            {task.description}
          </span>
        </div>

        {/* Date */}
        {task.date && (
          <div className="task-line-2">
            <span className="task-date">
              <strong>Date:</strong> {task.date}
            </span>
          </div>
        )}
      </div>

      {/* Edit button */}
      <button className="edit-button" onClick={() => onEdit(task)}>
        <Pencil size={18} />
      </button>

      {/* Delete button */}
      <button className="delete-button" onClick={() => onDelete(task.id)}>
        <Trash2 size={18} />
      </button>

    </div>
  );
}

export default TaskItem;
