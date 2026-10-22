import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Practice from './pages/Practice';
import Quiz from './pages/Quiz';
import About from './pages/About';
import { useApi } from './hooks/useApi';
import { useProgress } from './hooks/useProgress';

export default function App() {
  const {
    health,
    predicting,
    predictionResult,
    predictionError,
    sendPrediction,
    resetPrediction,
  } = useApi();

  const { progress, recordPractice, recordQuiz, resetProgress } = useProgress();

  return (
    <div className="min-h-screen bg-[#064734] text-white flex flex-col selection:bg-[#E0FFC2] selection:text-[#064734]">
      <Navbar health={health} />

      <main className="flex-1 w-full flex flex-col">
        <Routes>
          <Route
            path="/"
            element={<Home health={health} progress={progress} />}
          />
          <Route
            path="/learn"
            element={<Learn progress={progress} resetProgress={resetProgress} />}
          />
          <Route
            path="/practice"
            element={
              <Practice
                health={health}
                predicting={predicting}
                predictionResult={predictionResult}
                predictionError={predictionError}
                sendPrediction={sendPrediction}
                resetPrediction={resetPrediction}
                recordPractice={recordPractice}
              />
            }
          />
          <Route
            path="/quiz"
            element={<Quiz progress={progress} recordQuiz={recordQuiz} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="border-t border-[#E0FFC2]/20 bg-[#032b1f] text-[#E0FFC2]/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="font-bold tracking-tight text-[#E0FFC2] text-sm">SignBridge</span>
            <span className="text-[#E0FFC2]/70">
              Dedicated to accessible, inclusive communication for Deaf communities and learners.
            </span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <Link to="/about" className="hover:text-white transition-colors">
              About & Mission
            </Link>
            <a
              href="https://islrtc.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline decoration-[#E0FFC2]/40 underline-offset-4"
            >
              ISLRTC Standards
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
