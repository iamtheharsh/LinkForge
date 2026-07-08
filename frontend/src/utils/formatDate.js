/**
 * Formats a Date object or timestamp into a human-readable date and time string.
 * @param {Date|string|number} dateVal 
 * @returns {string}
 */
export function formatDate(dateVal) {
  if (!dateVal) return "Never";
  const date = new Date(dateVal);
  if (isNaN(date.getTime())) return "Never";
  
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
