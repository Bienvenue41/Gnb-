import React, { useState, useRef, useEffect, useCallback } from 'react';
import LivePage from './LivePage';
import MeetingRoomPage from './MeetingRoomPage';
import { GalleryIcon } from '../components/Icons';

type Mode = 'photo' | 'video' | 'live' | 'meeting';

const UploadPage: React.FC = () => {
  const [mode, setMode] = useState<Mode>('photo');
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaPreview, setMediaPreview] = useState<{ url: string; type: 'photo' | 'video' } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);


  const setupCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: true,
      });
      setMediaStream(stream);
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  }, []);

  const cleanupCamera = useCallback(() => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
      setMediaStream(null);
    }
  }, [mediaStream]);

  useEffect(() => {
    if ((mode === 'photo' || mode === 'video') && !mediaPreview) {
      setupCamera();
    }
    
    // The returned function is used for cleanup. React will call the function
    // from the previous render, which correctly captures the stream to be cleaned up.
    return cleanupCamera;
  }, [mode, mediaPreview, setupCamera, cleanupCamera]);

  useEffect(() => {
    if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
    }
  }, [mediaStream]);


  const handleTakePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setMediaPreview({ url: dataUrl, type: 'photo' });
      }
    }
  };

  const handleStartRecording = () => {
    if (mediaStream) {
      setIsRecording(true);
      recordedChunksRef.current = [];
      const recorder = new MediaRecorder(mediaStream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setMediaPreview({ url, type: 'video' });
      };
      recorder.start();
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };
  
  const handleShutterClick = () => {
    if (mode === 'photo') {
      handleTakePhoto();
    } else {
      if (isRecording) {
        handleStopRecording();
      } else {
        handleStartRecording();
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('image/') ? 'photo' : 'video';
      setMediaPreview({ url, type });
    }
  };

  const handleDiscard = () => {
    setMediaPreview(null);
  };
  
  const handlePost = () => {
    alert('La fonctionnalité de publication n\'est pas encore implémentée.');
    handleDiscard();
  };

  if (mediaPreview) {
    return (
      <div className="relative h-full w-full bg-black">
        {mediaPreview.type === 'photo' ? (
          <img src={mediaPreview.url} alt="Aperçu" className="w-full h-full object-contain" />
        ) : (
          <video src={mediaPreview.url} controls autoPlay loop className="w-full h-full object-contain" />
        )}
        <div className="absolute top-0 left-0 p-4 z-10">
           <button onClick={handleDiscard} className="w-10 h-10 flex items-center justify-center bg-black/50 rounded-full text-white text-2xl font-bold">
            &lt;
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent flex items-center space-x-4">
            <input type="text" placeholder="Ajouter une légende..." className="flex-1 bg-white/20 text-white placeholder-gray-300 rounded-lg py-2 px-4 focus:outline-none"/>
            <button onClick={handlePost} className="bg-rose-500 text-white font-semibold py-2 px-6 rounded-lg">
                Publier
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-black flex flex-col">
       <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*,video/*"
        className="hidden"
      />
      <div className="flex-1 overflow-hidden">
        {(mode === 'photo' || mode === 'video') && (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
        )}
        {mode === 'live' && <LivePage />}
        {mode === 'meeting' && <MeetingRoomPage />}
      </div>

      <div className="pt-4 pb-6 px-6 flex flex-col items-center">
        <div className="h-28 flex items-center justify-center w-full">
            {(mode === 'photo' || mode === 'video') && (
                <div className="flex justify-between items-center w-full max-w-xs">
                    <div className="w-16 h-16" />
                    <button onClick={handleShutterClick} className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center transition-transform duration-200 active:scale-90 bg-white/20">
                        {mode === 'video' && (
                            <div className={`w-16 h-16 rounded-full bg-rose-500 ${isRecording ? 'rounded-md animate-pulse' : ''} transition-all duration-200`}></div>
                        )}
                    </button>
                     <button onClick={() => fileInputRef.current?.click()} className="w-16 h-16 flex flex-col items-center justify-center text-white bg-gray-800/70 rounded-lg hover:bg-gray-700 transition-colors">
                        <GalleryIcon className="w-8 h-8" />
                        <span className="text-xs mt-1">Galerie</span>
                    </button>
                </div>
            )}
        </div>

        <div className="flex space-x-6 text-white font-semibold bg-black/30 px-4 py-2 rounded-full">
          <button onClick={() => setMode('photo')} className={mode === 'photo' ? 'text-white' : 'text-gray-400'}>
            Photo
          </button>
          <button onClick={() => setMode('video')} className={mode === 'video' ? 'text-white' : 'text-gray-400'}>
            Vidéo
          </button>
           <button onClick={() => setMode('live')} className={mode === 'live' ? 'text-white' : 'text-gray-400'}>
            Live
          </button>
           <button onClick={() => setMode('meeting')} className={mode === 'meeting' ? 'text-white' : 'text-gray-400'}>
            Salon
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;