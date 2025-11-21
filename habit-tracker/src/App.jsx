import React,{ useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';
import { StatsPanel } from './components/StatsPanel';
import { getToday, getWeekDates } from './utils/dates';
import { loadHabitsFromStorage, saveHabitsToStorage } from './utils/storage';
import './styles/globals.css';
import './styles/app.css';

const COLORS = ['#4caf50', '#f50', '#ff9800', '#e91e63', '#9c27b0'];

function getRandomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

export function App() {
  const [habits, setHabits ]= useState([]);

  useEffect(() => {
    const stored = loadHabitsFromStorage();
    setHabits(stored);
  }, []);

  useEffect(() => {
    saveHabitsToStorage(habits);
  }, [habits]);

  const weekDates = getWeekDates(getToday());

  const handleAddHabit = (name) => {
    const newHabit = {
      id: Date.now().toString(),
      name,
      color: getRandomColor(),
      createdAt: new Date().toISOString(),
      completions: {},
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const handleUpdateHabit = (id, updatedFields) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, ...updatedFields } : habit
      )
    );
  };

  const handleDeleteHabit = (id) => {
    const ok = window.confirm('Удалить привычку?');
    if (!ok) return;
setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const handleToggleCompletion = (habitId, dateKey) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== habitId) return habit;
        const current = habit.completions?.[dateKey] || false;
        return {
          ...habit,
          completions: {
            ...habit.completions,
            [dateKey]: !current,
          },
        };
      })
    );
  };

  return (
    <div className="app">
      <Header />
      <main>
        <HabitForm onAddHabit={handleAddHabit} />
        <StatsPanel habits={habits} weekDates={weekDates} />
        <HabitList
          habits={habits}
          weekDates={weekDates}
          onToggleCompletion={handleToggleCompletion}
          onDeleteHabit={handleDeleteHabit}
          onUpdateHabit={handleUpdateHabit}
        />
      </main>
    </div>
  );
}