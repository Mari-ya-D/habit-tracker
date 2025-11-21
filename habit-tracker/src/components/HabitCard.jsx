import React, { useState } from 'react';
import { formatDateShort } from '../utils/dates';
import '../styles/habitCard.css';

export function HabitCard({
  habit,
  weekDates,
  onToggleCompletion,
  onDeleteHabit,
  onUpdateHabit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(habit.name);

  const handleSaveName = () => {
    if (!draftName.trim()) return;
    onUpdateHabit(habit.id, { name: draftName.trim() });
    setIsEditing(false);
  };

  const totalDays = weekDates.length;
  const completedCount = weekDates.filter(
    (dateKey) => habit.completions?.[dateKey]
  ).length;
  const percent = totalDays ? Math.round((completedCount / totalDays) * 100) : 0;

  return (
    <div className="habit-card" style={{ borderLeftColor: habit.color }}>
      <div className="habit-card__header">
        {isEditing ? (
          <div className="habit-card__edit">
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
            />
<button onClick={handleSaveName}>OK</button>
            <button onClick={() => setIsEditing(false)}>Отмена</button>
          </div>
        ) : (
          <>
            <span className="habit-cardtitle">{habit.name}</span>
            <div className="habit-cardactions">
              <button onClick={() => setIsEditing(true)}>Ред.</button>
              <button onClick={() => onDeleteHabit(habit.id)}>Удал.</button>
            </div>
          </>
        )}
      </div>

      <div className="habit-cardweek">
        {weekDates.map((dateKey) => {
          const done = habit.completions?.dateKey;
          return (
            <button
              key={dateKey}
              className={
                'habit-cardday' +
                (done ? ' habit-cardday--done' : '')
              }
              onClick={() => onToggleCompletion(habit.id, dateKey)}
            >
              {formatDateShort(dateKey)}
            </button>
          );
        })}
      </div>

      <div className="habit-cardstats">
        {completedCount}/{totalDays} · {percent}%
      </div>
    </div>
  );
}