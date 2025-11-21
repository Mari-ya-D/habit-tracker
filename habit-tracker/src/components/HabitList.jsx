import React from 'react';
import { HabitCard } from './HabitCard';

export function HabitList({
  habits,
  weekDates,
  onToggleCompletion,
  onDeleteHabit,
  onUpdateHabit,
}) {
  if (!habits.length) {
    return <p className="empty-text">Добавь первую привычку, чтобы начать ✨</p>;
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          weekDates={weekDates}
          onToggleCompletion={onToggleCompletion}
          onDeleteHabit={onDeleteHabit}
          onUpdateHabit={onUpdateHabit}
        />
      ))}
    </div>
  );
}