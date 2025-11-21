const STORAGE_KEY = 'habit-tracker-habits';

export function loadHabitsFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveHabitsToStorage(habits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}