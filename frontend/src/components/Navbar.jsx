import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Video, BookOpen, HelpCircle, Info } from 'lucide-react';

export default function Navbar({ health }) {
  const getStatusBadge = () => {
    if (!health.checked) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-[#032b1f] text-[#E0FFC2]/80 border border-[#E0FFC2]/20 shadow-sm">
          Connecting...
        </span>
      );
    }
    if (!health.isOnline) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-rose-500 text-white shadow-sm" title="FastAPI backend is offline">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> Offline
        </span>
      );
    }
    if (!health.modelReady) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-amber-400 text-[#064734] shadow-sm" title="Model artifacts needed in artifacts/">
          <span className="w-1.5 h-1.5 rounded-full bg-[#064734]"></span> Model Needed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-[#E0FFC2] text-[#064734] shadow-sm border border-[#E0FFC2]" title="Backend and model ready!">
        <span className="w-2 h-2 rounded-full bg-[#064734]"></span> AI Ready
      </span>
    );
  };

  return (
    <div className="sticky top-0 z-50 w-full pointer-events-none -mb-20 sm:-mb-24 pt-3 sm:pt-4 px-3 sm:px-6 lg:px-8">
      <header className="max-w-6xl mx-auto pointer-events-auto bg-[#042e22] text-white border-2 border-[#E0FFC2]/25 rounded-xl shadow-2xl transition-all overflow-hidden">
        <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[#E0FFC2] text-[#064734] flex items-center justify-center font-black shadow-sm transition-transform group-hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 18h18" />
                <path d="M5 18v-4a7 7 0 0 1 14 0v4" />
                <path d="M12 7v11" />
                <circle cx="12" cy="5" r="2" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg tracking-tight text-white group-hover:text-[#E0FFC2] transition-colors leading-none">
                SignBridge
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#E0FFC2] mt-0.5">
                ISL Companion
              </span>
            </div>
          </Link>

          {/* Centered Segmented Navigation Dock */}
          <nav className="hidden md:flex items-center gap-1 p-1 bg-[#021c14] border border-[#E0FFC2]/20 rounded-lg shadow-inner">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#064734]/80'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/learn"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#064734]/80'
                }`
              }
            >
              <BookOpen size={14} /> Learn
            </NavLink>
            <NavLink
              to="/practice"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#064734]/80'
                }`
              }
            >
              <Video size={14} /> Practice
            </NavLink>
            <NavLink
              to="/quiz"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#064734]/80'
                }`
              }
            >
              <HelpCircle size={14} /> Quiz
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#E0FFC2] text-[#064734] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-[#064734]/80'
                }`
              }
            >
              <Info size={14} /> About
            </NavLink>
          </nav>

          {/* Status Badge */}
          <div className="flex items-center gap-2 shrink-0">
            {getStatusBadge()}
          </div>
        </div>

        {/* Mobile Navigation Dock */}
        <div className="flex md:hidden items-center justify-around border-t border-[#E0FFC2]/15 px-2 py-2 text-xs font-bold bg-[#021c14]">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-2.5 py-1 rounded-md transition-colors ${
                isActive ? 'bg-[#E0FFC2] text-[#064734]' : 'text-white/75'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/learn"
            className={({ isActive }) =>
              `px-2.5 py-1 rounded-md transition-colors ${
                isActive ? 'bg-[#E0FFC2] text-[#064734]' : 'text-white/75'
              }`
            }
          >
            Learn
          </NavLink>
          <NavLink
            to="/practice"
            className={({ isActive }) =>
              `px-2.5 py-1 rounded-md transition-colors ${
                isActive ? 'bg-[#E0FFC2] text-[#064734]' : 'text-white/75'
              }`
            }
          >
            Practice
          </NavLink>
          <NavLink
            to="/quiz"
            className={({ isActive }) =>
              `px-2.5 py-1 rounded-md transition-colors ${
                isActive ? 'bg-[#E0FFC2] text-[#064734]' : 'text-white/75'
              }`
            }
          >
            Quiz
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `px-2.5 py-1 rounded-md transition-colors ${
                isActive ? 'bg-[#E0FFC2] text-[#064734]' : 'text-white/75'
              }`
            }
          >
            About
          </NavLink>
        </div>
      </header>
    </div>
  );
}
