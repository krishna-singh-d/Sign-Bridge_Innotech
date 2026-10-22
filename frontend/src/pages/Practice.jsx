import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Video, AlertCircle } from 'lucide-react';
import WebcamCapture from '../components/WebcamCapture';
import PredictionResult from '../components/PredictionResult';
import { useWebcam } from '../hooks/useWebcam';
import { SUPPORTED_CLASSES, SIGN_DATA } from '../data/signData';

export default function Practice({
  health,
  predicting,
  predictionResult,
  predictionError,
  sendPrediction,
  resetPrediction,
  recordPractice,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSign = searchParams.get('sign') || 'A';
  const [selectedSign, setSelectedSign] = useState(
    SUPPORTED_CLASSES.includes(initialSign) ? initialSign : 'A'
  );
  const [guideImgError, setGuideImgError] = useState(false);

  const webcam = useWebcam();

  // Keep query param in sync with selected sign
  const handleSelectSign = (sign) => {
    setSelectedSign(sign);
    setSearchParams({ sign });
    resetPrediction();
    setGuideImgError(false);
  };

  const [capturedPreview, setCapturedPreview] = useState(null);

  // When user clicks "Check My Sign"
  const handleFrameCapture = async (blob) => {
    try {
      if (blob.previewUrl) {
        setCapturedPreview(blob.previewUrl);
      }
      const result = await sendPrediction(blob);
      if (result && result.label) {
        recordPractice(result.label, result.score);
      }
    } catch (err) {
      console.warn('Prediction error handled in UI:', err);
    }
  };

  const targetSignData = selectedSign ? SIGN_DATA[selectedSign] : null;

  return (
    <div className="w-full flex flex-col flex-1">
      {/* Block 1: Header & Sign Selector (#E0FFC2 Pale Mint/Lime) */}
      <section className="w-full bg-[#E0FFC2] text-[#064734] border-b border-[#064734]/15 pt-28 sm:pt-36 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#064734]/10 border border-[#064734]/25 text-[#064734] rounded-md text-xs font-bold uppercase tracking-wider">
              <Video size={14} />
              <span>Live Interactive Practice</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#064734] tracking-tight">
              Practice Handshapes
            </h1>
            <p className="text-sm sm:text-base text-[#064734]/85 max-w-2xl leading-relaxed font-medium">
              Select a sign to practice, align your hand inside the webcam guide frame, and receive AI feedback.
            </p>
          </div>

          {/* Model Status Alert Banner */}
          {!health.modelReady && (
            <div className="flex items-start gap-3 p-4 bg-[#064734] text-white border-2 border-[#064734] rounded-lg shadow-md">
              <AlertCircle className="text-[#E0FFC2] shrink-0 mt-0.5" size={20} />
              <div className="text-xs space-y-1">
                <h4 className="font-bold text-white text-sm">Recognition Engine Standby</h4>
                <p className="text-[#E0FFC2]/85">
                  The SignBridge backend is running, but the recognition model is not yet loaded into active memory.
                  Please ensure <code className="bg-[#021c14] px-1.5 py-0.5 rounded text-[#E0FFC2]">model.pth</code> and <code className="bg-[#021c14] px-1.5 py-0.5 rounded text-[#E0FFC2]">class_mapping.json</code> are present in <code className="bg-[#021c14] px-1.5 py-0.5 rounded text-[#E0FFC2]">artifacts/</code>.
                </p>
              </div>
            </div>
          )}

          {/* Target Sign Selector Bar */}
          <div className="p-4 sm:p-5 bg-[#064734] border-2 border-[#064734] rounded-lg flex flex-col sm:flex-row sm:items-center gap-4 shadow-md">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E0FFC2] shrink-0">
              Select Target Sign:
            </span>
            <div className="flex flex-wrap gap-2.5">
              {SUPPORTED_CLASSES.map((cls) => (
                <button
                  key={cls}
                  onClick={() => handleSelectSign(cls)}
                  className={`w-11 h-11 rounded-md flex items-center justify-center font-black text-base transition-all border ${
                    selectedSign === cls
                      ? 'bg-[#E0FFC2] text-[#064734] border-[#E0FFC2] shadow-md scale-105'
                      : 'bg-[#042e22] text-[#E0FFC2] border-[#E0FFC2]/30 hover:border-[#E0FFC2] hover:bg-[#053b2b]'
                  }`}
                  title={`Practice handshape ${cls}`}
                >
                  <span>{cls}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Block 2: Main Workspace (#064734 Forest Green) */}
      <section className="w-full bg-[#064734] text-white py-12 sm:py-16 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Live Webcam Viewport */}
            <div className="lg:col-span-7">
              <WebcamCapture
                webcam={webcam}
                onCapture={handleFrameCapture}
                isPredicting={predicting}
                modelReady={health.modelReady}
                targetSign={selectedSign}
              />
            </div>

            {/* Right Column: Reference Card & Feedback Result */}
            <div className="lg:col-span-5 space-y-6">
              {/* Target Reference Guide Card */}
              {targetSignData && (
                <div className="bg-[#042e22] border border-[#E0FFC2]/20 rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#E0FFC2]/15 flex items-center gap-3 bg-[#021c14]/40">
                    <div className="w-10 h-10 rounded-md bg-[#E0FFC2] text-[#064734] font-black text-xl flex items-center justify-center">
                      <span>{targetSignData.label}</span>
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-[#E0FFC2]/70 font-semibold block">
                        Target Handshape
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {targetSignData.difficulty} Level
                      </span>
                    </div>
                  </div>

                  {/* Authentic Studio Reference Image */}
                  <div className="relative aspect-4/3 bg-[#021c14] flex items-center justify-center overflow-hidden border-y border-[#E0FFC2]/15">
                    {!guideImgError ? (
                      <img
                        src={targetSignData.image}
                        alt={`Real studio reference for Indian Sign Language ${targetSignData.label}`}
                        className="w-full h-full object-cover"
                        onError={() => setGuideImgError(true)}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-7xl font-black text-[#E0FFC2] tracking-wider mb-2">
                          {targetSignData.label}
                        </span>
                        <span className="text-xs font-bold text-white/70 uppercase tracking-widest">
                          Visual Reference Guide
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 bg-[#064734] border border-[#E0FFC2]/40 text-[#E0FFC2] text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md shadow-sm">
                      Studio Guide
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-white/90 leading-relaxed">{targetSignData.description}</p>
                    <div className="p-3 bg-[#064734]/60 border border-[#E0FFC2]/20 rounded-md text-xs space-y-1">
                      <span className="font-bold text-[#E0FFC2] block">Posture Tip:</span>
                      <p className="text-[#E0FFC2]/90 leading-relaxed">{targetSignData.instruction}</p>
                    </div>
                    {targetSignData.tips && (
                      <div className="p-3 bg-[#064734]/60 border border-[#E0FFC2]/20 rounded-md text-xs space-y-1">
                        <span className="font-bold text-[#E0FFC2] block">Alignment Check:</span>
                        <p className="text-[#E0FFC2]/90 leading-relaxed">{targetSignData.tips}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* AI Recognition Result */}
              <PredictionResult
                result={predictionResult}
                error={predictionError}
                targetSign={selectedSign}
                capturedPreview={capturedPreview}
                onClear={() => {
                  resetPrediction();
                  setCapturedPreview(null);
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
