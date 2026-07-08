/**
 * Validates if a string is a correctly formatted URL.
 * Must begin with http:// or https://.
 * @param {string} url 
 * @returns {boolean}
 */
export function validateUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (_) {
    return false;
  }
}
