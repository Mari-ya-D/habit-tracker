import React, { useState } from 'react';

export function HabitForm({ onAddHabit }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddHabit(name.trim());
    setName('');
  };

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Новая привычка..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Добавить</button>
    </form>
  );
}