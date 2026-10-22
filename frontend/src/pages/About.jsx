import React from 'react';
import { Users, Heart, BookOpen, ShieldCheck, ExternalLink, Sparkles, CheckCircle2, Compass, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full flex flex-col flex-1">
      {/* Block 1: Header (#E0FFC2 Pale Mint/Lime) */}
      <section className="w-full bg-[#E0FFC2] text-[#064734] border-b border-[#064734]/15 pt-28 sm:pt-36 pb-14 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#064734]/10 border border-[#064734]/25 text-[#064734] rounded-md text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Mission & Framework</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#064734] tracking-tight">
            About SignBridge
          </h1>
          <p className="text-sm sm:text-lg text-[#064734]/85 leading-relaxed font-medium max-w-2xl mx-auto">
            An interactive, privacy-first sign language companion dedicated to making Indian Sign Language (ISL) fingerspelling intuitive, accessible, and self-guided for learners everywhere.
          </p>
        </div>
      </section>

      {/* Block 2: Audience & Pedagogy (#064734 Forest Green) */}
      <section className="w-full bg-[#064734] text-white py-14 sm:py-20 border-b border-[#E0FFC2]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Who SignBridge is For */}
          <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-bold">
                <Users size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Who SignBridge Is For</h2>
            </div>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Communication is a fundamental human right. SignBridge is built to bridge the gap between spoken and signed worlds:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-[#E0FFC2]/20 text-[#E0FFC2] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div className="text-xs sm:text-sm space-y-1">
                  <strong className="text-white block font-semibold">Deaf & Hard-of-Hearing Learners:</strong>
                  <span className="text-[#E0FFC2]/80 block leading-relaxed">Master foundational fingerspelling with self-paced, objective posture guidance.</span>
                </div>
              </div>

              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-[#E0FFC2]/20 text-[#E0FFC2] flex items-center justify-center shrink-0 mt-0.5">
                  <Heart size={16} />
                </div>
                <div className="text-xs sm:text-sm space-y-1">
                  <strong className="text-white block font-semibold">Families & Loved Ones:</strong>
                  <span className="text-[#E0FFC2]/80 block leading-relaxed">Build natural bilingual communication at home with children or relatives who sign.</span>
                </div>
              </div>

              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-[#E0FFC2]/20 text-[#E0FFC2] flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen size={16} />
                </div>
                <div className="text-xs sm:text-sm space-y-1">
                  <strong className="text-white block font-semibold">Educators & Speech Therapists:</strong>
                  <span className="text-[#E0FFC2]/80 block leading-relaxed">Incorporate interactive computer-vision assisted practice into classrooms and clinical therapy.</span>
                </div>
              </div>

              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-[#E0FFC2]/20 text-[#E0FFC2] flex items-center justify-center shrink-0 mt-0.5">
                  <Award size={16} />
                </div>
                <div className="text-xs sm:text-sm space-y-1">
                  <strong className="text-white block font-semibold">Community Allies & Healthcare Staff:</strong>
                  <span className="text-[#E0FFC2]/80 block leading-relaxed">Emergency responders, nurses, and service professionals seeking essential sign literacy to welcome everyone.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pedagogical Approach */}
          <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-bold">
                <Compass size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">The Pedagogical Approach</h2>
            </div>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Traditional sign language charts and cartoon diagrams often fail to communicate crucial 3D spatial cues — such as thumb tension, finger arching, and palm orientation. When learners practice alone, bad habits easily form unnoticed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md space-y-2">
                <span className="text-xs font-black text-[#E0FFC2] tracking-wider uppercase block bg-[#021c14]/50 w-fit px-2 py-0.5 rounded border border-[#E0FFC2]/20">
                  Step 01
                </span>
                <strong className="text-white text-sm block font-semibold">Authentic Visual Reference</strong>
                <p className="text-xs text-[#E0FFC2]/80 leading-relaxed">
                  Study real studio photographs of each sign posture rather than abstract emojis or flat sketches.
                </p>
              </div>
              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md space-y-2">
                <span className="text-xs font-black text-[#E0FFC2] tracking-wider uppercase block bg-[#021c14]/50 w-fit px-2 py-0.5 rounded border border-[#E0FFC2]/20">
                  Step 02
                </span>
                <strong className="text-white text-sm block font-semibold">Smart Alignment & Adaptive Inference</strong>
                <p className="text-xs text-[#E0FFC2]/80 leading-relaxed">
                  Practice in front of your camera with an alignment guide and adaptive contrast normalization that functions reliably in everyday room conditions.
                </p>
              </div>
              <div className="p-4 bg-[#064734]/50 border border-[#E0FFC2]/15 rounded-md space-y-2">
                <span className="text-xs font-black text-[#E0FFC2] tracking-wider uppercase block bg-[#021c14]/50 w-fit px-2 py-0.5 rounded border border-[#E0FFC2]/20">
                  Step 03
                </span>
                <strong className="text-white text-sm block font-semibold">Active Recall Quizzing</strong>
                <p className="text-xs text-[#E0FFC2]/80 leading-relaxed">
                  Reinforce muscle memory through timed visual multiple-choice questions to build long-term retention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 3: Linguistic Standards (#E0FFC2 Pale Mint/Lime) */}
      <section className="w-full bg-[#E0FFC2] text-[#064734] py-14 sm:py-20 border-b border-[#064734]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[#064734] text-[#E0FFC2] flex items-center justify-center font-bold shadow-md">
              <BookOpen size={20} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#064734]">Linguistic Attribution & Standards</h2>
          </div>
          <p className="text-sm sm:text-base text-[#064734]/85 leading-relaxed font-medium">
            SignBridge follows standardized Indian Sign Language (ISL) fingerspelling handshapes. Handshapes are cross-referenced with educational resources and publications from:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <a
              href="https://islrtc.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 bg-[#064734] border-2 border-[#064734] rounded-lg text-[#E0FFC2] hover:bg-[#032b1f] transition-all flex items-center justify-between text-sm font-bold shadow-md"
            >
              <span>Indian Sign Language Research & Training Centre (ISLRTC)</span>
              <ExternalLink size={16} className="shrink-0 ml-2" />
            </a>
            <a
              href="https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 bg-[#064734] border-2 border-[#064734] rounded-lg text-[#E0FFC2] hover:bg-[#032b1f] transition-all flex items-center justify-between text-sm font-bold shadow-md"
            >
              <span>RealSign Open ISL Research Project</span>
              <ExternalLink size={16} className="shrink-0 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Block 4: Privacy & Honest Scope (#021c14 Deep Dark Forest) */}
      <section className="w-full bg-[#021c14] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="border border-[#E0FFC2]/25 rounded-lg p-6 sm:p-8 space-y-4 bg-[#032b1f] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-bold">
                <ShieldCheck size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Privacy & Honest Scope</h2>
            </div>
            <p className="text-sm text-white/90 leading-relaxed">
              <strong>Zero Persistent Storage:</strong> Camera feeds are processed in transient local memory. No frames, personal recordings, or biometric identifiers are ever stored on disk or sent to external cloud servers.
            </p>
            <div className="p-4 bg-[#021c14] border border-[#E0FFC2]/20 rounded-md text-xs text-[#E0FFC2]/80 space-y-1">
              <strong className="text-[#E0FFC2] block font-bold text-sm">Educational Scope:</strong>
              <p className="leading-relaxed">
                SignBridge focuses specifically on isolated fingerspelling handshapes for beginner practice. Fluent Indian Sign Language is a rich, natural visual language with its own grammar, facial grammar, and dynamic two-handed movements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
