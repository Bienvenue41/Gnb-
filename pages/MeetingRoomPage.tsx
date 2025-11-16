import React, { useState, useEffect, useRef } from 'react';
import { MeetingRoomIcon } from '../components/Icons';

const MeetingRoomPage: React.FC = () => {
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const setupCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setMediaStream(stream);
      } catch (err)
 {
        console.error("Error accessing camera for meeting room:", err);
      }
    };

    setupCamera();

    return () => {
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
    <div className="h-full w-full bg-black flex flex-col items-center justify-center text-white p-4">
      <div className="w-full max-w-xs text-center">
        <MeetingRoomIcon className="w-12 h-12 mx-auto mb-2 text-cyan-400" />
        <h1 className="text-2xl font-bold mb-2">Salon de réunion</h1>
        <p className="text-gray-400 mb-6">Aperçu de votre caméra avant de rejoindre.</p>
      </div>

      <div className="w-full max-w-xs aspect-video bg-gray-900 rounded-lg mb-6 overflow-hidden relative flex items-center justify-center">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className={`w-full h-full object-cover transition-opacity duration-300 ${mediaStream ? 'opacity-100' : 'opacity-0'}`}
        />
        {!mediaStream && <div className="absolute text-gray-500 text-sm">
            Aperçu caméra
        </div>}
      </div>

      <div className="w-full max-w-xs space-y-4">
        <input 
          type="text"
          placeholder="Entrer le code du salon"
          className="w-full bg-gray-800 text-white placeholder-gray-400 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <button className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
          Rejoindre
        </button>
        <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-gray-700"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">OU</span>
            <div className="flex-grow border-t border-gray-700"></div>
        </div>
        <button className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
          Créer un salon
        </button>
      </div>
    </div>
  );
};

export default MeetingRoomPage;
