// Talks to the Vercel serverless function. This is how React and Node.js are connected:
// the browser sends  POST /api/analyze  with JSON { text }  and receives JSON back.

export async function analyzeRequest(text) {
  let response;
  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
  } catch {
    throw new Error('Could not reach the server. Check your internet connection and try again.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // The server answered with something that is not JSON (for example an HTML error page).
  }

  if (!response.ok || !data || data.ok !== true) {
    const message =
      data?.error?.message ||
      (response.status === 404
        ? 'The analysis API was not found (404). If you are running locally, use "npm run dev".'
        : `The server returned an unexpected response (status ${response.status}). Please try again.`);
    throw new Error(message);
  }
  return data.analysis;
}
