import React, { useState, useEffect, useRef } from 'react';
import { LiveIcon } from '../components/Icons';

const LivePage: React.FC = () => {
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const setupCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setMediaStream(stream);
      } catch (err) {
        console.error("Error accessing camera for live stream:", err);
      }
    };

    setupCamera();

    return () => {
      // Use a function-based state update to get the latest state in the cleanup function
      setMediaStream(currentStream => {
        if (currentStream) {
          currentStream.getTracks().forEach(track => track.stop());
        }
        return null;
      });
    };
  }, []); // Run only on mount and unmount

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
    }
  }, [mediaStream]);

  return (
    <div className="h-full w-full bg-black flex flex-col items-center justify-between text-white p-4">
       <div className="flex items-center space-x-2 self-start bg-black/50 px-3 py-1 rounded-full">
         <LiveIcon className="w-5 h-5 text-rose-500 animate-pulse" />
         <span className="font-bold">LIVE</span>
       </div>
      
      <div className="w-full flex-1 my-4 flex items-center justify-center relative">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className="w-full h-full object-cover rounded-lg bg-gray-900"
        />
        {!mediaStream && <div className="absolute text-center text-gray-400 p-4">
            <p className="font-semibold">Accès à la caméra requis</p>
            <p className="text-sm">Veuillez autoriser l'accès à votre caméra et microphone dans les paramètres de votre navigateur.</p>
        </div>}
      </div>

      <button className="w-full max-w-xs bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition-colors">
        Lancer le direct
      </button>
    </div>
  );
};

export default LivePage;
