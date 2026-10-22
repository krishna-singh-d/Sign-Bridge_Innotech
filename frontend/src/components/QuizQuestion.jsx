import React, { useState } from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { SIGN_DATA } from '../data/signData';

export default function QuizQuestion({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Reset img error on new question
  React.useEffect(() => {
    setImgError(false);
  }, [question]);

  const handleSelect = (option) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    setHasAnswered(true);
  };

  const handleNext = () => {
    const isCorrect = selectedOption === question.correctAnswer;
    onAnswer(isCorrect);
    setSelectedOption(null);
    setHasAnswered(false);
    setImgError(false);
  };

  const correctData = SIGN_DATA[question.correctAnswer];

  return (
    <div className="w-full max-w-xl mx-auto bg-[#042e22] border border-[#E0FFC2]/25 rounded-lg p-6 sm:p-8 shadow-xl space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold tracking-wider uppercase text-[#E0FFC2]">
          <span>Question {currentIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(((currentIndex + 1) / totalQuestions) * 100)}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#021c14] border border-[#E0FFC2]/20 overflow-hidden">
          <div
            className="h-full bg-[#E0FFC2] transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="flex flex-col items-center text-center space-y-4">
        {question.image && !imgError ? (
          <div className="w-44 h-44 rounded-lg overflow-hidden bg-[#021c14] border-2 border-[#E0FFC2]/30 shadow-md group">
            <img
              src={question.image}
              alt="Sign clue"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <div className="w-28 h-28 rounded-lg bg-[#021c14] border-2 border-[#E0FFC2]/30 flex flex-col items-center justify-center shadow-md">
            <span className="text-3xl font-black text-[#E0FFC2]">?</span>
            <span className="text-[10px] font-bold text-white/70 uppercase tracking-wider mt-1">Clue</span>
          </div>
        )}
        <h3 className="text-base sm:text-lg font-semibold text-white leading-relaxed max-w-md">
          {question.question}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {question.options.map((option) => {
          let btnClass = 'p-4 rounded-lg border-2 text-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ';
          if (hasAnswered) {
            if (option === question.correctAnswer) {
              btnClass += 'border-[#E0FFC2] bg-[#E0FFC2] text-[#064734] shadow-md';
            } else if (option === selectedOption) {
              btnClass += 'border-rose-400 bg-rose-500/20 text-rose-200';
            } else {
              btnClass += 'opacity-40 border-[#E0FFC2]/15 bg-[#021c14] text-white/50';
            }
          } else {
            btnClass += 'border-[#E0FFC2]/25 bg-[#032b1f] text-white hover:border-[#E0FFC2] hover:bg-[#053b2b] cursor-pointer';
          }

          return (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={hasAnswered}
              className={btnClass}
            >
              <span>{option}</span>
              {hasAnswered && option === question.correctAnswer && (
                <Check size={20} className="stroke-[3]" />
              )}
              {hasAnswered && option === selectedOption && option !== question.correctAnswer && (
                <X size={20} className="stroke-[3]" />
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div className="bg-[#021c14]/90 border border-[#E0FFC2]/25 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                selectedOption === question.correctAnswer ? 'text-[#E0FFC2]' : 'text-rose-300'
              }`}
            >
              {selectedOption === question.correctAnswer ? (
                <>
                  <Check size={16} /> Correct Answer!
                </>
              ) : (
                <>
                  <X size={16} /> Incorrect
                </>
              )}
            </span>
            <p className="text-xs text-white/80 leading-normal">
              Sign <strong className="text-white">"{question.correctAnswer}"</strong>: {correctData?.instruction}
            </p>
          </div>

          <button
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-bold bg-[#E0FFC2] text-[#064734] hover:bg-white active:scale-95 transition-all shadow shrink-0"
          >
            <span>{currentIndex + 1 === totalQuestions ? 'Finish Quiz' : 'Next Question'}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
