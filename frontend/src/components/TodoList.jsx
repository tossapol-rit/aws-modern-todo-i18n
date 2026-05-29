import React from 'react';
import { useTranslation } from 'react-i18next';
import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete }) {
  const { t } = useTranslation();

  if (todos.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center animate-fade-in">
        <div className="text-5xl mb-4">🎯</div>
        <p className="text-white/40">{t('app.emptyState')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          index={index}
        />
      ))}
    </div>
  );
}

export default TodoList;
