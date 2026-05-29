import React, { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, index }) {
  const [isLeaving, setIsLeaving] = useState(false);

  const handleDelete = () => {
    setIsLeaving(true);
    setTimeout(() => onDelete(todo.id), 300);
  };

  return (
    <div
      className={`todo-item animate-slide-up ${
        isLeaving ? 'opacity-0 scale-95 -translate-x-4' : ''
      }`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`checkbox-custom flex-shrink-0 ${todo.completed ? 'checked' : ''}`}
      >
        {todo.completed && (
          <svg className="w-3.5 h-3.5 text-white animate-scale-in" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Task Text */}
      <span
        className={`flex-1 text-sm md:text-base transition-all duration-300 ${
          todo.completed
            ? 'text-white/30 line-through'
            : 'text-white/90'
        }`}
      >
        {todo.task}
      </span>

      {/* Timestamp */}
      <span className="hidden sm:block text-xs text-white/20 flex-shrink-0">
        {new Date(todo.createdAt).toLocaleDateString()}
      </span>

      {/* Delete Button */}
      <button
        onClick={handleDelete}
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
                   text-white/20 hover:text-red-400 hover:bg-red-500/10
                   transition-all duration-200 group"
        aria-label="Delete"
      >
        <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}

export default TodoItem;
