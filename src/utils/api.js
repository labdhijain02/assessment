// Lightweight API utility for FinWise backend communication.
// Falls back gracefully when the backend is unavailable (e.g. Render free tier cold start).

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Generic fetch wrapper with timeout and error handling.
 * @param {string} endpoint - API path like '/api/blogs'
 * @param {object} options  - fetch options (method, body, etc.)
 * @returns {Promise<any>}  - parsed JSON or null on failure
 */
export async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000); // 8s timeout for cold starts

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      console.warn(`API request timed out: ${endpoint}`);
    } else {
      console.warn(`API request failed: ${endpoint}`, error.message);
    }
    return null; // Return null so the frontend can fall back to static data
  } finally {
    clearTimeout(timeout);
  }
}
