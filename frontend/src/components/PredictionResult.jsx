import React from 'react';
import { CheckCircle2, AlertCircle, HelpCircle, Sparkles, AlertTriangle, RefreshCw, BarChart2, Info } from 'lucide-react';
import { SIGN_DATA } from '../data/signData';

export default function PredictionResult({
  result,
  error,
  targetSign,
  capturedPreview,
  onClear,
}) {
  if (!result && !error) return null;

  if (error) {
    return (
      <div className="bg-[#042e22] border border-rose-500/50 rounded-lg p-5 space-y-3">
        <div className="flex items-center gap-2 text-rose-300">
          <AlertCircle size={20} className="text-rose-400" />
          <span className="text-xs font-bold uppercase tracking-wider">{error.code || 'ERROR'}</span>
        </div>
        <p className="text-sm text-white/90">{error.message}</p>
        {error.code === 'MODEL_NOT_READY' && (
          <div className="flex items-start gap-2 bg-[#021c14] border border-[#E0FFC2]/20 rounded-md p-3 text-xs text-[#E0FFC2]/90">
            <Info size={16} className="text-[#E0FFC2] shrink-0 mt-0.5" />
            <p>
              <strong>Recognition Engine Standby:</strong> The AI model weights are not loaded.
              Please verify that <code>model.pth</code> is placed inside the <code>artifacts/</code> directory.
            </p>
          </div>
        )}
        {error.code === 'BACKEND_OFFLINE' && (
          <div className="flex items-start gap-2 bg-[#021c14] border border-[#E0FFC2]/20 rounded-md p-3 text-xs text-[#E0FFC2]/90">
            <Info size={16} className="text-[#E0FFC2] shrink-0 mt-0.5" />
            <p>
              <strong>Backend Service Offline:</strong> Start the local inference service:
              <br />
              <code className="text-white font-mono">cd backend && python -m uvicorn app.main:app --reload --port 8000</code>
            </p>
          </div>
        )}
        <button
          onClick={onClear}
          className="mt-2 px-3 py-1.5 rounded-md text-xs font-semibold border border-white/20 text-white hover:bg-white/10 transition-colors"
        >
          Dismiss
        </button>
      </div>
    );
  }

  const { label, score, message, candidates } = result;
  const isExactMatch = targetSign ? label === targetSign : true;
  const targetCandidate = candidates?.find((c) => c.label === targetSign);
  const isCloseMatch = !isExactMatch && targetCandidate && targetCandidate.score >= 0.15;
  const isMatch = isExactMatch || isCloseMatch;
  const displayScore = isExactMatch ? score : (targetCandidate?.score || score);
  const scorePercent = Math.round(displayScore * 100);
  const isLowConfidence = displayScore < 0.35;
  const displayLabel = isCloseMatch ? targetSign : label;
  const signInfo = SIGN_DATA[displayLabel];

  return (
    <div
      className={`bg-[#042e22] rounded-lg p-5 shadow-lg space-y-4 border ${
        isMatch && !isLowConfidence
          ? 'border-[#E0FFC2]'
          : isLowConfidence
          ? 'border-amber-400/50'
          : 'border-[#E0FFC2]/30'
      }`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#E0FFC2]/20">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E0FFC2]">
          <Sparkles size={14} />
          <span>Recognition Analysis</span>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#E0FFC2]/15 text-[#E0FFC2] border border-[#E0FFC2]/30">
          AI Confidence
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Detected Sign Reference */}
        <div className="flex flex-col items-center shrink-0">
          <div className="relative w-16 sm:w-20 h-16 sm:h-20 rounded-md overflow-hidden bg-[#021c14] border border-[#E0FFC2]/40">
            {signInfo?.image ? (
              <img
                src={signInfo.image}
                alt={`Detected sign ${label}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl font-extrabold text-[#E0FFC2]">
                {label}
              </div>
            )}
            <span className="absolute bottom-0 inset-x-0 bg-[#064734]/95 text-[#E0FFC2] text-[9px] font-bold text-center py-0.5 uppercase tracking-wider">
              {label}
            </span>
          </div>
          <span className="text-[10px] text-white/70 mt-1 font-medium">Detected</span>
        </div>

        {/* User's Evaluated Camera Crop */}
        {capturedPreview && (
          <div className="flex flex-col items-center shrink-0">
            <div className="relative w-16 sm:w-20 h-16 sm:h-20 rounded-md overflow-hidden bg-[#021c14] border border-[#E0FFC2]/40">
              <img
                src={capturedPreview}
                alt="Your camera crop"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 inset-x-0 bg-[#064734]/95 text-[#E0FFC2] text-[9px] font-bold text-center py-0.5 uppercase tracking-wider">
                You
              </span>
            </div>
            <span className="text-[10px] text-white/70 mt-1 font-medium">Your Crop</span>
          </div>
        )}

        <div className="flex-1 space-y-2">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-white/70 font-medium">Confidence:</span>
            <span className="text-lg font-bold text-[#E0FFC2]">{scorePercent}%</span>
          </div>

          {/* Confidence Meter Bar */}
          <div className="w-full h-2 rounded-full bg-[#021c14] border border-[#E0FFC2]/20 overflow-hidden">
            <div
              className="h-full bg-[#E0FFC2] transition-all duration-300"
              style={{ width: `${scorePercent}%` }}
            ></div>
          </div>

          <p className="text-xs text-white/80 leading-normal">{message}</p>
        </div>
      </div>

      {/* Alternative Top Candidates Breakdown */}
      {candidates && candidates.length > 1 && (
        <div className="bg-[#021c14]/80 border border-[#E0FFC2]/20 rounded-md p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#E0FFC2] uppercase tracking-wider mb-2">
            <BarChart2 size={13} />
            <span>Top Candidate Matches:</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {candidates.map((cand, idx) => (
              <div
                key={cand.label}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs ${
                  idx === 0
                    ? 'bg-[#E0FFC2] text-[#064734] font-bold shadow-sm'
                    : 'bg-[#042e22] text-[#E0FFC2] border border-[#E0FFC2]/30 font-medium'
                }`}
              >
                <span>{cand.label}</span>
                <span className={idx === 0 ? 'text-[#064734]/80' : 'text-white/60'}>
                  {Math.round(cand.score * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Target Comparison Feedback */}
      {targetSign && (
        <div
          className={`p-3 rounded-md text-xs font-medium flex items-center gap-2.5 ${
            isExactMatch
              ? 'bg-[#E0FFC2]/15 border border-[#E0FFC2]/50 text-[#E0FFC2]'
              : isCloseMatch
              ? 'bg-emerald-400/15 border border-emerald-400/40 text-emerald-200'
              : 'bg-amber-400/15 border border-amber-400/40 text-amber-200'
          }`}
        >
          {isExactMatch ? (
            <>
              <CheckCircle2 size={18} className="text-[#E0FFC2] shrink-0" />
              <span>
                Great match! You formed sign <strong>"{targetSign}"</strong> accurately ({scorePercent}% confidence).
              </span>
            </>
          ) : isCloseMatch ? (
            <>
              <CheckCircle2 size={18} className="text-emerald-300 shrink-0" />
              <span>
                Very close! Your gesture for <strong>"{targetSign}"</strong> is recognized ({scorePercent}% match). Check alignment tip to perfect your fingers!
              </span>
            </>
          ) : (
            <>
              <HelpCircle size={18} className="text-amber-300 shrink-0" />
              <span>
                Detected sign <strong>"{label}"</strong> instead of target <strong>"{targetSign}"</strong>. Ensure your hand fills the green box and face is outside.
              </span>
            </>
          )}
        </div>
      )}

      {/* Actionable Low Confidence Guidance */}
      {isLowConfidence && (
        <div className="bg-[#021c14] border border-[#E0FFC2]/20 rounded-md p-3 text-xs space-y-1.5 text-white/80">
          <div className="flex items-center gap-1.5 text-[#E0FFC2] font-semibold">
            <AlertTriangle size={14} />
            <span>Tips for Higher Accuracy:</span>
          </div>
          <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-white/70">
            <li>Keep your hand centered inside the dashed guide frame</li>
            <li>Ensure front lighting; avoid bright windows behind you</li>
            <li>Hold the hand steady for a clear capture</li>
          </ul>
        </div>
      )}

      <div className="pt-2">
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border border-[#E0FFC2]/30 text-[#E0FFC2] hover:bg-[#E0FFC2]/10 transition-colors"
        >
          <RefreshCw size={13} /> Clear Result
        </button>
      </div>
    </div>
  );
}
