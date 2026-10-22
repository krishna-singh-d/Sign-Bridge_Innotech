import React, { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';
import SignCard from '../components/SignCard';
import { SUPPORTED_CLASSES, SIGN_DATA } from '../data/signData';

export default function Learn({ progress }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');

  const signsList = SUPPORTED_CLASSES.map((cls) => SIGN_DATA[cls]);

  const filteredSigns = signsList.filter((sign) => {
    const matchesSearch =
      sign.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty =
      difficultyFilter === 'ALL' || sign.difficulty.toUpperCase() === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  const practicedCount = Object.keys(progress.practiced || {}).length;
  const progressPercent = Math.round((practicedCount / SUPPORTED_CLASSES.length) * 100);

  return (
    <div className="w-full flex flex-col flex-1">
      {/* Block 1: Header, Progress & Filters (#E0FFC2 Pale Mint/Lime) */}
      <section className="w-full bg-[#E0FFC2] text-[#064734] border-b border-[#064734]/15 pt-28 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#064734]/10 text-[#064734] border border-[#064734]/25">
            <BookOpen size={13} />
            <span>Fingerspelling Curriculum</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-black text-[#064734] tracking-tight">
              Learn Handshapes
            </h1>
            <p className="text-sm sm:text-base text-[#064734]/85 leading-relaxed font-medium max-w-2xl mx-auto">
              Explore authentic studio photography for Indian Sign Language fingerspelling letters.
              Study finger placement, thumb alignment, and posture cues before practicing.
            </p>
          </div>

          {/* Progress & Stats Bar in Crisp Forest */}
          <div className="bg-[#064734] border-2 border-[#064734] rounded-lg p-4 sm:p-5 shadow-md space-y-2 text-left">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-white">Curriculum Progress</span>
              <span className="font-bold text-[#E0FFC2]">
                {practicedCount} of {SUPPORTED_CLASSES.length} signs practiced ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded bg-[#021c14] border border-[#E0FFC2]/20 overflow-hidden">
              <div
                className="h-full bg-[#E0FFC2] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Search & Filters Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="relative flex-1 min-w-[240px]">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#064734]/60" />
              <input
                type="text"
                placeholder="Search by letter or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white border-2 border-[#064734]/30 text-[#064734] placeholder-[#064734]/50 text-sm font-medium focus:outline-none focus:border-[#064734] transition-colors shadow-sm"
              />
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-md bg-[#064734] border border-[#064734] shadow-sm">
              <button
                onClick={() => setDifficultyFilter('ALL')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                  difficultyFilter === 'ALL'
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#E0FFC2]/10'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDifficultyFilter('EASY')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                  difficultyFilter === 'EASY'
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#E0FFC2]/10'
                }`}
              >
                Easy
              </button>
              <button
                onClick={() => setDifficultyFilter('MEDIUM')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                  difficultyFilter === 'MEDIUM'
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#E0FFC2]/10'
                }`}
              >
                Medium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Block 2: Sign Cards Grid (#064734 Forest Green) */}
      <section className="w-full bg-[#064734] text-white py-12 sm:py-16 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSigns.map((sign) => (
              <SignCard
                key={sign.label}
                sign={sign}
                practiceStats={progress.practiced?.[sign.label]}
              />
            ))}
          </div>

          {filteredSigns.length === 0 && (
            <div className="text-center py-16 text-[#E0FFC2]/60 text-sm">
              No handshapes match your search. Try resetting your filter.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
