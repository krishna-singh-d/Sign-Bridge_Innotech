import React, { useRef, useState } from 'react';
import { Camera, CameraOff, Sparkles, RefreshCw, AlertTriangle, ShieldCheck, Upload, Image as ImageIcon } from 'lucide-react';

export default function WebcamCapture({
  webcam,
  onCapture,
  isPredicting,
  modelReady,
  targetSign,
}) {
  const { videoRef, status, errorMessage, startCamera, stopCamera } = webcam;
  const fileInputRef = useRef(null);
  const [captureNotice, setCaptureNotice] = useState('');

  const handleCaptureClick = async () => {
    if (isPredicting) return;
    if (status !== 'active') {
      setCaptureNotice('Please click "Start Camera" or "Upload Image" first.');
      return;
    }
    if (!modelReady) {
      setCaptureNotice('Model is not ready. Please ensure the backend is running at http://localhost:8000.');
      return;
    }
    setCaptureNotice('');
    try {
      const blob = await webcam.captureFrame({ cropROI: true });
      onCapture(blob);
    } catch (err) {
      console.error('Frame capture failed:', err);
      setCaptureNotice(err.message || 'Frame capture failed. Please wait a moment and try again.');
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onCapture(file);
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full max-w-xl aspect-[4/3] bg-[#021c14] rounded-lg border border-[#E0FFC2]/25 overflow-hidden shadow-lg relative">
        {/* Permanent Video Viewport */}
        <div className={`w-full h-full relative items-center justify-center ${status === 'active' ? 'flex' : 'hidden'}`}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover mirror-mode"
            onLoadedMetadata={(e) => {
              e.target.play().catch(console.warn);
            }}
          />

          {/* Hand Alignment Guide Box */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 h-64 relative border-2 border-dashed border-[#E0FFC2]/50 rounded-lg flex flex-col items-center justify-between p-2.5">
              <div className="absolute -top-0.5 -left-0.5 w-5 h-5 border-t-2 border-l-2 border-[#E0FFC2] rounded-tl-md"></div>
              <div className="absolute -top-0.5 -right-0.5 w-5 h-5 border-t-2 border-r-2 border-[#E0FFC2] rounded-tr-md"></div>
              <div className="absolute -bottom-0.5 -left-0.5 w-5 h-5 border-b-2 border-l-2 border-[#E0FFC2] rounded-bl-md"></div>
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 border-b-2 border-r-2 border-[#E0FFC2] rounded-br-md"></div>
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#064734]/95 text-[#E0FFC2] border border-[#E0FFC2]/40 shadow-sm">
                {targetSign ? `Target: Sign "${targetSign}"` : 'Align hand here'}
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#032b1f]/90 text-white/90 border border-white/20 shadow-sm">
                Bring hand close to fill frame • Keep face out
              </span>
            </div>
          </div>

          {/* Live indicator badge */}
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold bg-[#042e22] text-[#E0FFC2] border border-[#E0FFC2]/40 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#E0FFC2] animate-pulse"></span> Live Camera
          </div>
        </div>

        {/* Placeholder overlay when camera is not actively streaming */}
        {status !== 'active' && (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#042e22]">
            {status === 'requesting' ? (
              <div className="flex flex-col items-center gap-3 max-w-sm">
                <RefreshCw size={36} className="text-[#E0FFC2] animate-spin" />
                <p className="text-base font-semibold text-white">Requesting camera permission...</p>
                <span className="text-xs text-[#E0FFC2]/70">Please allow camera access in your browser prompt</span>
              </div>
            ) : status === 'denied' ? (
              <div className="flex flex-col items-center gap-3 max-w-sm text-rose-300">
                <AlertTriangle size={36} className="text-rose-400" />
                <h4 className="text-lg font-bold text-white">Camera Access Denied</h4>
                <p className="text-xs text-white/80">{errorMessage}</p>
                <button
                  onClick={startCamera}
                  className="mt-2 px-4 py-2 rounded-md text-xs font-bold bg-[#E0FFC2] text-[#064734] hover:bg-white transition-all"
                >
                  Try Again
                </button>
              </div>
            ) : status === 'error' ? (
              <div className="flex flex-col items-center gap-3 max-w-sm text-rose-300">
                <AlertTriangle size={36} className="text-rose-400" />
                <h4 className="text-lg font-bold text-white">Camera Device Error</h4>
                <p className="text-xs text-white/80">{errorMessage}</p>
                <button
                  onClick={startCamera}
                  className="mt-2 px-4 py-2 rounded-md text-xs font-bold bg-[#E0FFC2] text-[#064734] hover:bg-white transition-all"
                >
                  Retry Camera
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center max-w-sm">
                <div className="w-16 h-16 rounded-lg bg-[#E0FFC2]/10 border border-[#E0FFC2]/30 flex items-center justify-center text-[#E0FFC2] mb-3">
                  <Camera size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Camera Standby</h3>
                <p className="text-sm text-white/80 leading-relaxed mb-3">
                  SignBridge analyzes your fingerspelling gesture live through your camera.
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#E0FFC2] bg-[#E0FFC2]/10 px-3 py-1 rounded border border-[#E0FFC2]/20 mb-5">
                  <ShieldCheck size={14} />
                  <span>Processed locally in memory, never saved.</span>
                </div>
                <div className="flex items-center gap-3 flex-wrap justify-center">
                  <button
                    onClick={startCamera}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-bold bg-[#E0FFC2] text-[#064734] hover:bg-white active:scale-95 transition-all shadow"
                    id="start-camera-btn"
                  >
                    <Camera size={16} />
                    <span>Start Camera</span>
                  </button>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold border border-[#E0FFC2]/30 text-[#E0FFC2] hover:bg-[#E0FFC2]/10 active:scale-95 transition-all"
                    title="Upload an image file directly from your computer"
                  >
                    <Upload size={16} />
                    <span>Upload Image</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {captureNotice && (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium bg-rose-500/20 text-rose-200 border border-rose-500/30 mt-3 max-w-xl">
          <AlertTriangle size={14} />
          <span>{captureNotice}</span>
        </div>
      )}

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/jpeg,image/png,image/webp,image/bmp"
        style={{ display: 'none' }}
      />

      {/* Controls below video */}
      <div className="mt-4 w-full max-w-xl">
        {status === 'active' ? (
          <div className="flex items-center justify-center gap-3 w-full">
            <button
              onClick={handleCaptureClick}
              disabled={isPredicting}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-base font-bold bg-[#E0FFC2] text-[#064734] hover:bg-white active:scale-[0.99] transition-all shadow-md ${
                isPredicting ? 'opacity-75 cursor-wait' : ''
              }`}
              id="check-sign-btn"
            >
              {isPredicting ? (
                <>
                  <RefreshCw size={18} className="animate-spin text-[#064734]" />
                  <span>Analyzing Handshape...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>Check My Sign</span>
                </>
              )}
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isPredicting}
              className="inline-flex items-center justify-center p-3 rounded-md border border-[#E0FFC2]/30 text-[#E0FFC2] hover:bg-[#E0FFC2]/15 active:scale-95 transition-all"
              title="Or upload an image file from disk"
            >
              <Upload size={18} />
            </button>

            <button
              onClick={stopCamera}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-[#E0FFC2]/30 text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all text-sm font-medium"
              title="Stop camera preview"
            >
              <CameraOff size={16} />
              <span>Stop</span>
            </button>
          </div>
        ) : (
          <div className="flex justify-center pt-1">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isPredicting || !modelReady}
              className="inline-flex items-center gap-1.5 text-xs text-[#E0FFC2] hover:underline underline-offset-4 font-medium transition-colors"
            >
              <ImageIcon size={14} />
              <span>No webcam? Click here to test with an image file</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
