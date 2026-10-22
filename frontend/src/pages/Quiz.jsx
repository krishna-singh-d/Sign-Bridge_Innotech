import React, { useState } from 'react';
import { Award, Trophy, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import QuizQuestion from '../components/QuizQuestion';
import { generateQuizQuestions } from '../data/signData';

export default function Quiz({ progress, recordQuiz }) {
  const [gameState, setGameState] = useState('start'); // 'start' | 'playing' | 'finished'
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);

  const startNewQuiz = (count = 8) => {
    const qList = generateQuizQuestions(count);
    setQuestions(qList);
    setCurrentIdx(0);
    setScore(0);
    setGameState('playing');
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore((s) => s + 1);
    }

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      // Finished
      const finalScore = isCorrect ? score + 1 : score;
      recordQuiz(finalScore, questions.length);
      setGameState('finished');

      // Trigger confetti if scored 70% or more
      if (finalScore / questions.length >= 0.7) {
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch (e) {
          // ignore
        }
      }
    }
  };

  const bestScore = progress.quizScores && progress.quizScores.length > 0
    ? Math.max(...progress.quizScores.map((s) => s.percentage))
    : 0;

  return (
    <div className="w-full flex flex-col flex-1">
      {gameState === 'start' && (
        <>
          {/* Block 1: Quiz Hero Header (#E0FFC2 Pale Mint/Lime) */}
          <section className="w-full bg-[#E0FFC2] text-[#064734] border-b border-[#064734]/15 pt-28 sm:pt-36 pb-14 sm:pb-20">
            <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-lg bg-[#064734] text-[#E0FFC2] flex items-center justify-center shadow-lg">
                <Trophy size={36} />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl font-black text-[#064734] tracking-tight">
                  Sign Language Quiz
                </h1>
                <p className="text-sm sm:text-base text-[#064734]/85 leading-relaxed max-w-md mx-auto font-medium">
                  Test your knowledge of Indian Sign Language handshapes and anatomical posture rules.
                </p>
              </div>

              {bestScore > 0 && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#064734] rounded-md text-xs font-bold text-[#E0FFC2] shadow-sm">
                  <Award size={16} />
                  <span>Personal Best: <strong className="text-white ml-1 font-black">{bestScore}%</strong></span>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => startNewQuiz(10)}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#064734] text-[#E0FFC2] font-black rounded-md hover:bg-[#032b1f] hover:text-white transition-all flex items-center justify-center gap-2 text-sm shadow-md"
                >
                  <Sparkles size={16} />
                  <span>Standard Quiz (10 Signs)</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => startNewQuiz(26)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#064734] text-[#E0FFC2] font-black rounded-md hover:bg-[#032b1f] hover:text-white transition-all flex items-center justify-center gap-2 text-sm shadow-md"
                >
                  <span>Complete A–Z (All 26)</span>
                </button>
                <button
                  onClick={() => startNewQuiz(5)}
                  className="w-full sm:w-auto px-6 py-3.5 border-2 border-[#064734] text-[#064734] font-bold rounded-md hover:bg-[#064734]/10 transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <span>Quick Blitz (5 Signs)</span>
                </button>
              </div>
            </div>
          </section>

          {/* Block 2: Quiz Guide Highlights (#064734 Forest Green) */}
          <section className="w-full bg-[#064734] text-white py-12 flex-1">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-5 space-y-2">
                  <span className="text-xs font-black uppercase tracking-wider text-[#E0FFC2] block">Visual Clues</span>
                  <h4 className="text-sm font-bold text-white">Studio Imagery</h4>
                  <p className="text-xs text-[#E0FFC2]/80 leading-relaxed">
                    Identify signs from authentic photographs and anatomical descriptions.
                  </p>
                </div>
                <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-5 space-y-2">
                  <span className="text-xs font-black uppercase tracking-wider text-[#E0FFC2] block">Instant Feedback</span>
                  <h4 className="text-sm font-bold text-white">Immediate Accuracy</h4>
                  <p className="text-xs text-[#E0FFC2]/80 leading-relaxed">
                    See correct answers right away to reinforce retention and muscle memory.
                  </p>
                </div>
                <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-5 space-y-2">
                  <span className="text-xs font-black uppercase tracking-wider text-[#E0FFC2] block">Personal Best</span>
                  <h4 className="text-sm font-bold text-white">Score Tracking</h4>
                  <p className="text-xs text-[#E0FFC2]/80 leading-relaxed">
                    Track your performance history locally with celebration on high scores.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {gameState === 'playing' && questions.length > 0 && (
        <section className="w-full bg-[#064734] text-white pt-28 sm:pt-36 pb-12 flex-1 flex items-center justify-center">
          <div className="max-w-2xl w-full mx-auto px-4">
            <QuizQuestion
              question={questions[currentIdx]}
              currentIndex={currentIdx}
              totalQuestions={questions.length}
              onAnswer={handleAnswer}
            />
          </div>
        </section>
      )}

      {gameState === 'finished' && (
        <section className="w-full bg-[#064734] text-white pt-28 sm:pt-36 pb-12 flex-1 flex items-center justify-center">
          <div className="max-w-md w-full mx-auto px-4">
            <div className="bg-[#042e22] border-2 border-[#E0FFC2]/30 rounded-lg p-6 sm:p-8 text-center space-y-6 shadow-xl">
              <div className="w-16 h-16 mx-auto rounded-lg bg-[#E0FFC2] text-[#064734] flex items-center justify-center shadow-sm">
                <Trophy size={36} />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-white">Quiz Complete!</h2>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-black text-[#E0FFC2]">{score}</span>
                  <span className="text-lg text-[#E0FFC2]/60 font-bold">/ {questions.length}</span>
                </div>
                <p className="text-xs font-bold text-[#E0FFC2] uppercase tracking-wider">
                  {Math.round((score / questions.length) * 100)}% Accuracy
                </p>
              </div>

              <p className="text-sm text-white/90 leading-relaxed">
                {score / questions.length >= 0.8
                  ? 'Outstanding! You have mastered these ISL handshape postures.'
                  : score / questions.length >= 0.5
                    ? 'Good work! Review the lesson cards in Learn mode to sharpen your memory.'
                    : 'Keep practicing! Review each hand posture in Learn mode before trying again.'}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => startNewQuiz(questions.length)}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#E0FFC2] text-[#064734] font-black rounded-md hover:bg-[#d4f8b2] transition-colors inline-flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  <RotateCcw size={16} />
                  <span>Play Again</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
