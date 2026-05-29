import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

function TodoInput({ onAdd }) {
  const { t } = useTranslation();
  const [task, setTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    onAdd(task.trim());
    setTask('');
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-2 flex gap-2 animate-slide-up">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder={t('app.addPlaceholder')}
        className="glass-input flex-1 rounded-xl px-5 py-3 text-white bg-transparent text-sm md:text-base"
      />
      <button
        type="submit"
        disabled={!task.trim()}
        className="btn-primary rounded-xl px-6 py-3 text-sm md:text-base 
                   disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {t('app.addButton')}
      </button>
    </form>
  );
}

export default TodoInput;
