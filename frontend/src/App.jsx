import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import LanguageSwitcher from './components/LanguageSwitcher';
import FilterTabs from './components/FilterTabs';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const { t } = useTranslation();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_URL}/todos`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setTodos(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (task) => {
    try {
      const res = await fetch(`${API_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task }),
      });
      if (!res.ok) throw new Error('Failed to add');
      const newTodo = await res.json();
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t.id === id);
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      if (!res.ok) throw new Error('Failed to toggle');
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const res = await fetch(`${API_URL}/todos/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8 md:py-16">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-800/10 rounded-full blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative w-full max-w-2xl animate-fade-in">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
              {t('app.title')}
            </h1>
            <p className="text-white/40 mt-1 text-sm">{t('app.subtitle')}</p>
          </div>
          <LanguageSwitcher />
        </header>

        {/* Add Todo */}
        <TodoInput onAdd={addTodo} />

        {/* Stats & Filter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-8 mb-4 gap-3">
          <p className="text-white/50 text-sm">
            {t('app.completedCount', { count: completedCount, total: todos.length })}
          </p>
          <FilterTabs filter={filter} setFilter={setFilter} />
        </div>

        {/* Todo List */}
        {loading ? (
          <div className="glass rounded-2xl p-12 text-center">
            <div className="inline-block w-8 h-8 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin" />
            <p className="text-white/40 mt-4">{t('app.loading')}</p>
          </div>
        ) : error ? (
          <div className="glass rounded-2xl p-8 text-center border-red-500/20">
            <p className="text-red-300">{t('app.error')}</p>
            <button onClick={fetchTodos} className="btn-primary mt-4 text-sm">
              Retry
            </button>
          </div>
        ) : (
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-white/20 text-xs">
          {t('app.footer')}
        </footer>
      </div>
    </div>
  );
}

export default App;
