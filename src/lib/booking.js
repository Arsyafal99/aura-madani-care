// Aturan minimal H-1 berdasarkan tanggal kalender lokal di browser.
export function isAtLeastOneDayAhead(dateString) {
  if (!dateString) return false;
  const selected = new Date(`${dateString}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selected.setHours(0, 0, 0, 0);
  const minimum = new Date(today);
  minimum.setDate(minimum.getDate() + 1);
  return selected >= minimum;
}