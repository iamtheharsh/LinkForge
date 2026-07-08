const API_BASE_URL = "http://localhost:8001";

/**
 * Sends a request to the backend to generate a shortened URL.
 * @param {string} url - Long URL to shorten.
 * @param {string} expiresIn - Expiration type (e.g. '1h', '1d', '7d', '30d', 'never' or ISO string).
 * @returns {Promise<{shortURL: string, qrCode: string, expiresAt: string}>}
 */
export async function shortenLink(url, expiresIn) {
  const response = await fetch(`${API_BASE_URL}/url`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url, expiresIn }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to shorten URL");
  }

  return response.json();
}

/**
 * Fetches click analytics for a specific shortened ID.
 * @param {string} shortId - The shortened slug.
 * @returns {Promise<{totalClicks: number, expiresAt: string, analytics: Array<{timestamp: number}>}>}
 */
export async function getAnalytics(shortId) {
  const response = await fetch(`${API_BASE_URL}/url/analytics/${shortId}`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to fetch analytics");
  }

  return response.json();
}
