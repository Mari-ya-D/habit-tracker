import React from 'react';

export function StatsPanel({ habits = [], weekDates = [] }) {
  const totalHabits = habits.length;
  const totalPossible = totalHabits * weekDates.length;

  let totalChecks = 0;
  habits.forEach((habit) => {
    weekDates.forEach((dateKey) => {
      if (habit.completions?.[dateKey]) totalChecks += 1;
    });
  });

  const overallPercent = totalPossible
    ? Math.round((totalChecks / totalPossible) * 100)
    : 0;

  return (
    <div className="stats-panel">
      <span>Привычек: {totalHabits}</span>
      <span>Отметок за неделю: {totalChecks}</span>
      <span>Общий прогресс: {overallPercent}%</span>
    </div>
  );
}
