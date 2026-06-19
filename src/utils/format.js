export function barColor(value) {
  if (value === 100) return "#1D9E75";
  if (value >= 60)   return "#378ADD";
  if (value >= 30)   return "#BA7517";
  return "#E24B4A";
}

export function taskPercent(tasks) {
  if (!tasks || !tasks.total) return 0;
  return Math.round((tasks.done / tasks.total) * 100);
}

/** Clamp a number between min and max. */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
