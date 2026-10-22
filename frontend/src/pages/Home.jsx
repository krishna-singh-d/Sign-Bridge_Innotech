import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Video, BookOpen, HelpCircle, Shield, ArrowRight, CheckCircle2, Activity } from 'lucide-react';
import { SUPPORTED_CLASSES } from '../data/signData';

export default function Home({ health, progress }) {
  const practicedCount = Object.keys(progress.practiced || {}).length;

  return (
    <div className="w-full flex flex-col">
      {/* Block 1: Hero Section (Pale Mint/Lime #E0FFC2) */}
      <section className="w-full bg-[#E0FFC2] text-[#064734] border-b border-[#064734]/15 pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider bg-[#064734]/30 text-[#064734] border border-[#064734]/25 mb-6">
            <span>Interactive Sign Language Academy</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#064734] mb-6 leading-[1.1]">
            Bridge the Gap with{' '}
            <span className="underline decoration-[#064734]/30 decoration-wavy underline-offset-8">
              SignBridge
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#064734]/85 max-w-2xl mx-auto leading-relaxed mb-8 font-medium">
            An educational companion for Indian Sign Language fingerspelling.
            Learn distinct handshapes from authentic studio photography, practice live with your camera, and receive intelligent pedagogical feedback.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/practice"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-md text-sm font-extrabold bg-[#064734] text-[#E0FFC2] hover:bg-[#032b1f] hover:text-white active:scale-95 transition-all shadow-md"
            >
              <Video size={18} />
              <span>Launch Practice</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md text-sm font-bold border-2 border-[#064734] text-[#064734] hover:bg-[#064734]/10 active:scale-95 transition-all"
            >
              <BookOpen size={18} />
              <span>Explore Handshapes</span>
            </Link>
          </div>

          {/* Quick Metrics Bar inside Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#064734]/20 border-2 border-[#064734] rounded-lg bg-[#064734] max-w-2xl mx-auto mt-12 text-center shadow-lg">
            <div className="p-4 sm:p-5 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-[#E0FFC2]">{SUPPORTED_CLASSES.length}</span>
              <span className="text-xs text-white/80 uppercase tracking-wider font-bold mt-1">
                Visual Handshapes
              </span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-[#E0FFC2]">
                {practicedCount} / {SUPPORTED_CLASSES.length}
              </span>
              <span className="text-xs text-white/80 uppercase tracking-wider font-bold mt-1">
                Signs Practiced
              </span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col items-center justify-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded bg-[#E0FFC2] text-[#064734]">
                {health.modelReady ? (
                  <>
                    <CheckCircle2 size={13} /> Active
                  </>
                ) : (
                  <>
                    <Activity size={13} /> Standby
                  </>
                )}
              </span>
              <span className="text-xs text-white/80 uppercase tracking-wider font-bold mt-1">
                AI Status
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Block 2: How SignBridge Works (Forest Green #064734) */}
      <section className="w-full bg-[#064734] text-white py-16 sm:py-24 border-b border-[#E0FFC2]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E0FFC2] bg-[#E0FFC2]/15 px-3 py-1 rounded-md border border-[#E0FFC2]/30">
              Pedagogical Framework
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How SignBridge Works
            </h2>
            <p className="text-sm sm:text-base text-[#E0FFC2]/80 leading-relaxed">
              A 3-step structured pathway designed to turn passive observation into confident sign communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-[#E0FFC2] hover:bg-[#053b2b] transition-all duration-200 group shadow-sm">
              <div>
                <div className="w-12 h-12 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-bold mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  <BookOpen size={22} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">1. Learn Handshapes</h3>
                <p className="text-sm text-white/80 leading-relaxed mb-6">
                  Study authentic studio photography and anatomical guidance for standardized fingerspelling handshapes.
                </p>
              </div>
              <Link
                to="/learn"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E0FFC2] group-hover:text-white transition-colors"
              >
                <span>View Lessons</span> <ArrowRight size={13} />
              </Link>
            </div>

            <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-[#E0FFC2] hover:bg-[#053b2b] transition-all duration-200 group shadow-sm">
              <div>
                <div className="w-12 h-12 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-bold mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  <Video size={22} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">2. Interactive Practice</h3>
                <p className="text-sm text-white/80 leading-relaxed mb-6">
                  Position your hand inside the webcam guide frame. Real-time neural analysis verifies posture accuracy.
                </p>
              </div>
              <Link
                to="/practice"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E0FFC2] group-hover:text-white transition-colors"
              >
                <span>Start Camera</span> <ArrowRight size={13} />
              </Link>
            </div>

            <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-[#E0FFC2] hover:bg-[#053b2b] transition-all duration-200 group shadow-sm">
              <div>
                <div className="w-12 h-12 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-bold mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  <HelpCircle size={22} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">3. Knowledge Quiz</h3>
                <p className="text-sm text-white/80 leading-relaxed mb-6">
                  Reinforce muscle memory and cognitive retention through visual recall questions and track your score.
                </p>
              </div>
              <Link
                to="/quiz"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E0FFC2] group-hover:text-white transition-colors"
              >
                <span>Take Quiz</span> <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Block 3: Interactive Practice Callout (Pale Mint/Lime #E0FFC2) */}
      <section className="w-full bg-[#E0FFC2] text-[#064734] py-14 sm:py-18 border-b border-[#064734]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-[#064734]/10 border border-[#064734]/20 inline-block">
              Real-Time Computer Vision
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#064734]">
              Ready to verify your hand posture?
            </h3>
            <p className="text-sm sm:text-base text-[#064734]/85 max-w-xl leading-relaxed font-medium">
              Position yourself comfortably in front of your camera. Our lightweight model provides instant posture verification in everyday lighting.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              to="/practice"
              className="px-6 py-3.5 rounded-md font-bold text-sm bg-[#064734] text-[#E0FFC2] hover:bg-[#032b1f] hover:text-white transition-colors flex items-center gap-2 shadow-md"
            >
              <Video size={16} />
              <span>Launch Live Practice</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/quiz"
              className="px-5 py-3.5 rounded-md font-bold text-sm border-2 border-[#064734] text-[#064734] hover:bg-[#064734]/10 transition-colors"
            >
              <span>Test Knowledge</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Block 4: Scope & Honest AI Limitations Banner (Deep Dark Green #021c14) */}
      <section className="w-full bg-[#021c14] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E0FFC2]/25 rounded-lg p-6 sm:p-8 flex items-start gap-4 bg-[#032b1f] shadow-sm">
            <div className="w-10 h-10 rounded-md bg-[#E0FFC2] text-[#064734] flex items-center justify-center shrink-0 mt-0.5 font-bold">
              <Shield size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">Pedagogical Scope & Linguistic Integrity</h4>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                SignBridge is a visual fingerspelling companion designed for self-practice of isolated hand gestures.
                It does <strong>not</strong> substitute full fluent Indian Sign Language (ISL), which incorporates facial expressions, spatial grammar, and continuous two-handed discourse.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
