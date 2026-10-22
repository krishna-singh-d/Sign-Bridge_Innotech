/**
 * SignBridge — useApi Hook
 * 
 * Provides reactive backend health status and prediction actions.
 */

import { useState, useEffect, useCallback } from 'react';
import { checkHealth, predictSign } from '../lib/api';

export function useApi() {
  const [health, setHealth] = useState({
    isOnline: false,
    modelReady: false,
    modelVersion: 'unknown',
    checked: false,
    error: null,
  });

  const [predicting, setPredicting] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [predictionError, setPredictionError] = useState(null);

  const refreshHealth = useCallback(async () => {
    try {
      const data = await checkHealth();
      setHealth({
        isOnline: true,
        modelReady: Boolean(data.model_ready),
        modelVersion: data.model_version || 'mobilenetv2-isl-v1',
        checked: true,
        error: null,
      });
      return data;
    } catch (err) {
      setHealth({
        isOnline: false,
        modelReady: false,
        modelVersion: 'unknown',
        checked: true,
        error: err.message || 'Cannot connect to backend server',
      });
      return null;
    }
  }, []);

  // Check health on mount and periodically every 15 seconds
  useEffect(() => {
    refreshHealth();
    const interval = setInterval(refreshHealth, 15000);
    return () => clearInterval(interval);
  }, [refreshHealth]);

  const sendPrediction = useCallback(async (imageBlob) => {
    setPredicting(true);
    setPredictionError(null);
    setPredictionResult(null);

    try {
      const result = await predictSign(imageBlob);
      setPredictionResult(result);
      return result;
    } catch (err) {
      let errMessage = err.message || 'Failed to analyze sign.';
      let errCode = err.code || 'UNKNOWN_ERROR';
      
      // Handle network drop / server down
      if (err.name === 'TypeError' || (err.message && err.message.toLowerCase().includes('fetch'))) {
        errCode = 'BACKEND_OFFLINE';
        errMessage = 'Cannot connect to FastAPI backend. Please ensure the backend is running at http://localhost:8000.';
      }

      const errObj = {
        code: errCode,
        message: errMessage,
        status: err.status || 500,
      };
      setPredictionError(errObj);
      throw errObj;
    } finally {
      setPredicting(false);
    }
  }, []);

  const resetPrediction = useCallback(() => {
    setPredictionResult(null);
    setPredictionError(null);
  }, []);

  return {
    health,
    predicting,
    predictionResult,
    predictionError,
    refreshHealth,
    sendPrediction,
    resetPrediction,
  };
}
