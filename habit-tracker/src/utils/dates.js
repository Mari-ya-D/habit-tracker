// YYYY-MM-DD для сегодняшнего дня
export function getToday() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}
// Массив из 7 дат текущей недели (Пн–Вс)
export function getWeekDates(referenceDateString) {
  const ref = new Date(referenceDateString);
  const day = ref.getDay(); // 0 - Вс, 1 - Пн, ...
  const mondayDiff = (day === 0 ? -6 : 1) - day; // сдвиг до понедельника

  const monday = new Date(ref);
  monday.setDate(ref.getDate() + mondayDiff);

  const result = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    result.push(d.toISOString().slice(0, 10));
  }
  return result;
}

// Короткое имя дня недели
export function formatDateShort(dateString) {
  const d = new Date(dateString);
  const day = d.getDay();
  const map = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  return map[day];
}