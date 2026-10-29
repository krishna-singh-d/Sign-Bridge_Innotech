/**
 * SignBridge — useWebcam Hook
 * 
 * Manages webcam media stream lifecycle:
 * - Permission requests and states ('idle', 'requesting', 'active', 'denied', 'error')
 * - Single-frame capture to Blob (JPEG)
 * - Safe track cleanup on stop and component unmount
 * - Reliable srcObject synchronization with <video> DOM element
 */

import { useState, useRef, useCallback, useEffect } from 'react';

export function useWebcam() {
  const [stream, setStream] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'requesting' | 'active' | 'denied' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  
  const videoRef = useRef(null);

  // Stop camera tracks and release hardware
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (e) {
          // ignore
        }
      });
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStatus('idle');
    setErrorMessage('');
  }, [stream]);

  // Request camera permission and start video stream
  const startCamera = useCallback(async () => {
    // If already active with valid tracks, don't restart
    if (status === 'active' && stream && stream.active) return;

    setStatus('requesting');
    setErrorMessage('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('error');
      setErrorMessage('Camera access is not supported by this browser. Please use Chrome, Edge, or Firefox.');
      return;
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
        audio: false,
      });

      setStream(mediaStream);
      setStatus('active');
    } catch (err) {
      console.error('Camera access error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setStatus('denied');
        setErrorMessage('Camera access was denied. Please click the camera icon in your browser address bar and choose "Always allow".');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setStatus('error');
        setErrorMessage('No camera device detected on your system. Please connect a webcam.');
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setStatus('error');
        setErrorMessage('Camera is currently in use by another application (e.g. Zoom, Teams). Please close other camera apps and retry.');
      } else {
        setStatus('error');
        setErrorMessage(`Unable to access camera: ${err.message || 'Unknown error'}`);
      }
    }
  }, [status, stream]);

  // CRITICAL: Synchronize media stream with <video> element once mounted
  useEffect(() => {
    if (videoRef.current && stream && status === 'active') {
      const video = videoRef.current;
      if (video.srcObject !== stream) {
        video.srcObject = stream;
      }
      video.play().catch((err) => {
        console.warn('Autoplay was prevented, waiting for user gesture:', err);
      });
    }
  }, [stream, status]);

  // Capture a single frame from the live video feed as a Blob
  // Includes smart ROI cropping to isolate the hand inside the guide box from background clutter
  const captureFrame = useCallback((options = { cropROI: true }) => {
    return new Promise((resolve, reject) => {
      const video = videoRef.current;
      if (!video || status !== 'active') {
        return reject(new Error('Camera is not active. Please click "Start Camera" first.'));
      }

      const vw = video.videoWidth || video.clientWidth || 640;
      const vh = video.videoHeight || video.clientHeight || 480;

      if (vw === 0 || vh === 0) {
        return reject(new Error('Camera feed is still initializing. Please wait a moment and try again.'));
      }

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        return reject(new Error('Failed to initialize canvas context.'));
      }

      if (options?.cropROI) {
        // Smart Hand ROI Crop:
        // Focus on the center guide frame (60% of min dimension) to comfortably capture the entire hand and fingers without clipping fingertips
        const size = Math.round(Math.min(vw, vh) * 0.60);
        const sx = Math.max(0, Math.round((vw - size) / 2));
        const sy = Math.max(0, Math.round((vh - size) / 2));

        // High resolution square output for crisp neural feature extraction
        canvas.width = 320;
        canvas.height = 320;

        // Mirror horizontally to match the user's mirrored camera preview
        ctx.save();
        ctx.translate(320, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, sx, sy, size, size, 0, 0, 320, 320);
        ctx.restore();
      } else {
        canvas.width = vw;
        canvas.height = vh;
        ctx.save();
        ctx.translate(vw, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, vw, vh);
        ctx.restore();
      }

      // Generate preview URL for immediate user visual feedback
      const previewUrl = canvas.toDataURL('image/jpeg', 0.85);

      // Convert to JPEG Blob with high quality
      canvas.toBlob(
        (blob) => {
          if (blob && blob.size > 0) {
            blob.previewUrl = previewUrl;
            resolve(blob);
          } else {
            reject(new Error('Failed to capture frame from video feed.'));
          }
        },
        'image/jpeg',
        0.92
      );
    });
  }, [status]);

  // Ensure camera shuts down when component unmounts
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    videoRef,
    status,
    errorMessage,
    startCamera,
    stopCamera,
    captureFrame,
    isActive: status === 'active',
  };
}
