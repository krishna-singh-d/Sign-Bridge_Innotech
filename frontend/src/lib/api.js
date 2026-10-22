/**
 * SignBridge API Client.
 * 
 * Handles all communication with the FastAPI backend.
 * API URL is configurable via VITE_API_URL environment variable.
 */

// When VITE_API_URL is provided, use it. Otherwise, in production (unified deployment)
// use relative path (''), or fallback to localhost:8000 for local development.
const API_BASE = import.meta.env.VITE_API_URL !== undefined && import.meta.env.VITE_API_URL !== ''
  ? import.meta.env.VITE_API_URL
  : (import.meta.env.PROD ? '' : 'http://localhost:8000');

/**
 * Check backend health and model status.
 */
export async function checkHealth() {
  const response = await fetch(`${API_BASE}/api/health`, {
    method: 'GET',
    signal: AbortSignal.timeout(5000),
  });
  
  if (!response.ok) {
    throw new Error(`Health check failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * Get supported sign language classes.
 */
export async function getClasses() {
  const response = await fetch(`${API_BASE}/api/classes`, {
    method: 'GET',
    signal: AbortSignal.timeout(5000),
  });
  
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(
      data?.error?.message || `Failed to fetch classes: ${response.status}`
    );
  }
  
  return response.json();
}

/**
 * Send a captured frame to the prediction endpoint.
 * @param {Blob} imageBlob - The captured webcam frame as a Blob.
 * @returns {Promise<Object>} - The prediction result or error.
 */
export async function predictSign(imageBlob) {
  const formData = new FormData();
  formData.append('file', imageBlob, 'capture.jpg');
  
  const response = await fetch(`${API_BASE}/api/predict`, {
    method: 'POST',
    body: formData,
    signal: AbortSignal.timeout(15000),
  });
  
  const data = await response.json().catch(() => null);
  
  if (!response.ok) {
    const message = data?.error?.message || `Prediction failed (${response.status})`;
    const code = data?.error?.code || 'UNKNOWN_ERROR';
    throw new PredictionError(message, code, response.status);
  }
  
  // Validate response shape
  if (!data || typeof data.label !== 'string') {
    throw new PredictionError(
      'Received an invalid response from the server.',
      'INVALID_RESPONSE',
      200
    );
  }
  
  return data;
}

/**
 * Custom error class for prediction errors.
 */
export class PredictionError extends Error {
  constructor(message, code, status) {
    super(message);
    this.name = 'PredictionError';
    this.code = code;
    this.status = status;
  }
}

export { API_BASE };
