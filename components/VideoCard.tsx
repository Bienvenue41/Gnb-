import React, { useState, useRef, useEffect } from 'react';
import type { Video } from '../types';
import { HeartIcon, CommentIcon, ShareIcon, MusicIcon, PlayIcon, EyeIcon, DownloadIcon } from './Icons';

interface VideoCardProps {
  video: Video;
  isActive: boolean;
  isMuted: boolean;
  onInteraction: () => void;
  onOpenComments: () => void;
  onIncrementView: (id: number) => void;
  onIncrementDownload: (id: number) => void;
}

const formatNumber = (num: number): string => {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};


const VideoCard: React.FC<VideoCardProps> = ({ video, isActive, isMuted, onInteraction, onOpenComments, onIncrementView, onIncrementDownload }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const viewedRef = useRef(false);
  const viewTimerRef = useRef<number | null>(null);

  const isGif = video.src.endsWith('.gif');
  const MIN_VIEW_DURATION = 2000; // 2 seconds

  const togglePlay = () => {
    if (isGif || !videoRef.current) return;
    
    if (videoRef.current.paused) {
      videoRef.current.play().catch(e => console.error("Error playing video:", e));
    } else {
      videoRef.current.pause();
    }
  };

  const handleClick = () => {
    if (!isGif) {
      onInteraction();
      togglePlay();
    }
  };
  
  const handleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFollowing(!isFollowing);
  };
  
  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    try {
        const response = await fetch(video.src);
        if (!response.ok) throw new Error('Network response was not ok.');
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        const fileExtension = video.src.split('.').pop() || 'mp4';
        a.download = `GNB_Video_${video.user.username}_${video.id}.${fileExtension}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
        onIncrementDownload(video.id);
    } catch (err) {
        console.error('Download failed:', err);
        alert('Le téléchargement a échoué.');
    }
  };

  useEffect(() => {
    // Clear any existing timer
    if (viewTimerRef.current) {
      clearTimeout(viewTimerRef.current);
      viewTimerRef.current = null;
    }

    // View counting logic
    if (isActive) {
      if (!viewedRef.current) {
        viewTimerRef.current = window.setTimeout(() => {
          const isPlayingVideo = videoRef.current && !videoRef.current.paused;
          if (isGif || isPlayingVideo) {
            onIncrementView(video.id);
            viewedRef.current = true;
          }
        }, MIN_VIEW_DURATION);
      }
    } else {
      viewedRef.current = false; // Reset on becoming inactive
    }

    // Video-specific logic
    if (!isGif) {
      const videoElement = videoRef.current;
      if (!videoElement) return;

      videoElement.muted = isMuted;

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);

      videoElement.addEventListener('play', handlePlay);
      videoElement.addEventListener('pause', handlePause);
      
      setIsPlaying(!videoElement.paused);
      
      if (isActive) {
        videoElement.play().catch(e => {
          console.error("Autoplay failed:", e);
          setIsPlaying(false);
        });
      } else {
        videoElement.pause();
        videoElement.currentTime = 0;
      }
      
      return () => {
        videoElement.removeEventListener('play', handlePlay);
        videoElement.removeEventListener('pause', handlePause);
        if (viewTimerRef.current) clearTimeout(viewTimerRef.current);
      };
    }
    
    // Cleanup for GIF timer
    return () => {
      if (viewTimerRef.current) clearTimeout(viewTimerRef.current);
    }

  }, [isActive, isMuted, onIncrementView, video.id, isGif]);

  return (
    <div className="relative h-full w-full snap-start" onClick={handleClick}>
      {isGif ? (
        <img 
          src={video.src} 
          alt={video.caption} 
          className="h-full w-full object-cover" 
        />
      ) : (
        <>
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            loop
            className="h-full w-full object-cover"
            playsInline
          />
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
              <PlayIcon className="h-20 w-20 text-white opacity-70" />
            </div>
          )}
        </>
      )}

      <div className="absolute bottom-0 left-0 w-full p-4 text-white bg-gradient-to-t from-black/50 to-transparent">
        <div className="flex items-end">
          <div className="flex-1">
             <div className="flex items-center space-x-2">
                <h3 className="font-bold text-lg">@{video.user.username}</h3>
                <button 
                  onClick={handleFollow} 
                  className={`border rounded-md px-2 py-0.5 text-xs font-semibold transition-colors ${
                    isFollowing 
                    ? 'border-gray-500 text-gray-400' 
                    : 'border-white text-white'
                  }`}
                >
                  {isFollowing ? 'Suivi' : 'Suivre'}
                </button>
            </div>
            <p className="text-sm my-1">{video.caption}</p>
            <div className="flex items-center text-sm text-gray-300">
                <EyeIcon className="w-4 h-4 mr-1.5" />
                <span>{formatNumber(video.views)} vues</span>
            </div>
            <div className="flex items-center text-sm mt-2">
              <MusicIcon className="w-4 h-4 mr-2" />
              <span>{video.song}</span>
            </div>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="flex flex-col items-center">
              <div className="bg-white/20 rounded-full p-3 mb-1">
                <img src={video.user.avatar} alt={video.user.username} className="w-10 h-10 rounded-full border-2 border-white"/>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <HeartIcon className="w-8 h-8"/>
              <span className="text-xs font-semibold">{formatNumber(video.likes)}</span>
            </div>
            <button className="flex flex-col items-center" onClick={(e) => { e.stopPropagation(); onOpenComments(); }}>
              <CommentIcon className="w-8 h-8"/>
              <span className="text-xs font-semibold">{formatNumber(video.comments.length)}</span>
            </button>
            <div className="flex flex-col items-center">
              <ShareIcon className="w-8 h-8"/>
              <span className="text-xs font-semibold">{formatNumber(video.shares)}</span>
            </div>
            <button className="flex flex-col items-center" onClick={handleDownload}>
              <DownloadIcon className="w-8 h-8"/>
              <span className="text-xs font-semibold">{formatNumber(video.downloads)}</span>
            </button>
            <div className="w-10 h-10 bg-gray-700 rounded-full animate-spin-slow border-2 border-gray-800">
                <img src={video.user.avatar} alt="song cover" className="w-full h-full rounded-full object-cover"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;