import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Award, Sparkles } from 'lucide-react';

export default function SignCard({ sign, practiceStats }) {
  const [imgError, setImgError] = useState(false);
  const isPracticed = practiceStats && practiceStats.count > 0;

  return (
    <div
      className={`bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-5 flex flex-col justify-between transition-all duration-200 hover:border-[#E0FFC2]/50 hover:bg-[#053b2b] ${
        isPracticed ? 'border-l-4 border-l-[#E0FFC2]' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline">
            <span className="text-3xl font-extrabold tracking-tight text-[#E0FFC2]">
              {sign.label}
            </span>
            <span className="text-xs font-semibold text-white/60 tracking-wider uppercase ml-2">
              Sign
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded border border-[#E0FFC2]/30 text-[#E0FFC2] bg-[#E0FFC2]/10">
              {sign.difficulty}
            </span>
            {isPracticed && (
              <span
                className="text-xs font-bold px-2 py-0.5 rounded bg-[#E0FFC2] text-[#064734] flex items-center gap-1"
                title={`Practiced ${practiceStats.count} times`}
              >
                <CheckCircle2 size={12} /> {practiceStats.count}x
              </span>
            )}
          </div>
        </div>

        {/* Visual Reference Image */}
        <div className="relative aspect-square w-full rounded-md overflow-hidden bg-[#021c14] border border-[#E0FFC2]/20 my-4 group flex items-center justify-center">
          {!imgError ? (
            <img
              src={sign.image}
              alt={`Indian Sign Language letter ${sign.label}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-4 text-center">
              <span className="text-6xl font-black text-[#E0FFC2] tracking-wider mb-2">
                {sign.label}
              </span>
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-widest">
                Handshape Reference
              </span>
            </div>
          )}
          <div className="absolute bottom-2 left-2 pointer-events-none">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-[#064734] text-[#E0FFC2] border border-[#E0FFC2]/40 shadow-sm">
              <Sparkles size={11} /> ISL Standard
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-white/90 leading-relaxed">
            {sign.description}
          </p>
          <div className="bg-[#021c14]/80 border border-[#E0FFC2]/15 rounded-md p-3">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#E0FFC2] mb-1">
              How to form
            </span>
            <p className="text-xs text-white/80 leading-normal">
              {sign.instruction}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 mt-2 border-t border-[#E0FFC2]/15 flex items-center justify-between gap-3">
        {practiceStats?.highestScore > 0 ? (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E0FFC2]">
            <Award size={14} className="text-[#E0FFC2]" />
            <span>Best: {(practiceStats.highestScore * 100).toFixed(0)}%</span>
          </div>
        ) : (
          <span className="text-xs text-white/50">Not practiced yet</span>
        )}
        <Link
          to={`/practice?sign=${sign.label}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#E0FFC2] text-[#064734] hover:bg-white active:scale-95 transition-all shadow-sm ml-auto"
        >
          <span>Practice</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
