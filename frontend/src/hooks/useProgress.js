/**
 * SignBridge — useProgress Hook
 * 
 * Manages user learning progress stored in localStorage:
 * - Practiced classes & count
 * - Quiz high scores & attempts
 * - Clear progress function
 */

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'signbridge_user_progress_v1';

const DEFAULT_PROGRESS = {
  practiced: {}, // { 'A': { count: 3, lastPracticed: 'timestamp', highestScore: 0.95 } }
  quizScores: [], // [ { date: '...', score: 7, total: 8, percentage: 87.5 } ]
  totalPracticeSessions: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Could not parse saved progress from localStorage:', e);
    }
    return DEFAULT_PROGRESS;
  });

  // Sync to localStorage whenever progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to write progress to localStorage:', e);
    }
  }, [progress]);

  // Record a practice attempt for a sign
  const recordPractice = useCallback((label, score) => {
    setProgress((prev) => {
      const current = prev.practiced[label] || { count: 0, highestScore: 0 };
      const updatedItem = {
        count: current.count + 1,
        lastPracticed: new Date().toISOString(),
        highestScore: Math.max(current.highestScore, score),
      };

      return {
        ...prev,
        totalPracticeSessions: prev.totalPracticeSessions + 1,
        practiced: {
          ...prev.practiced,
          [label]: updatedItem,
        },
      };
    });
  }, []);

  // Record a quiz completion
  const recordQuiz = useCallback((score, total) => {
    const entry = {
      date: new Date().toISOString(),
      score,
      total,
      percentage: Math.round((score / total) * 100),
    };

    setProgress((prev) => ({
      ...prev,
      quizScores: [entry, ...prev.quizScores].slice(0, 10), // keep latest 10
    }));
  }, []);

  // Reset all progress
  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    recordPractice,
    recordQuiz,
    resetProgress,
  };
}
