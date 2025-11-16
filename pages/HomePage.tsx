import React, { useState, useRef, useEffect, useCallback } from 'react';
import VideoCard from '../components/VideoCard';
import CommentsModal from '../components/CommentsModal';
import type { Video, Comment } from '../types';

const INITIAL_VIDEOS: Video[] = [
    {
    id: 4,
    user: { username: 'cutecritters', avatar: 'https://picsum.photos/id/1020/100/100' },
    src: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3RucXF6ZGR6Z2R2eG1qZmQ3b2ZpcXhpNndldjdoMjlzc2Y2dGNiZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7aD2v3Q0T7p3j44w/giphy.gif',
    poster: 'https://media.giphy.com/media/3o7aD2v3Q0T7p3j44w/giphy_s.gif',
    caption: 'Monday morning mood #sleepy #puppy #gif',
    song: 'Dreamy Sounds - The Sleepy Heads',
    likes: 15300,
    views: 987000,
    comments: [
        { id: 7, user: { username: 'doglover', avatar: 'https://picsum.photos/id/237/50/50' }, text: 'So adorable!' },
    ],
    shares: 1200,
    downloads: 250,
  },
  {
    id: 1,
    user: { username: 'js_movie14', avatar: 'https://picsum.photos/id/1011/100/100' },
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    caption: '#france #movie #Fr #🇫🇷 #fyp',
    song: 'son original - Js_movie14 - Js_...',
    likes: 6400,
    views: 125000,
    comments: [
      { id: 1, user: { username: 'user123', avatar: 'https://picsum.photos/id/201/50/50' }, text: 'Super film !' },
      { id: 2, user: { username: 'cinephile', avatar: 'https://picsum.photos/id/202/50/50' }, text: 'J\'adore cette scène' },
    ],
    shares: 97,
    downloads: 1300,
  },
  {
    id: 2,
    user: { username: 'naturelover', avatar: 'https://picsum.photos/id/1012/100/100' },
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    poster: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
    caption: 'The beauty of nature 🐘 #elephants #dream',
    song: 'Ambient Gold - Explorers',
    likes: 10100,
    views: 250000,
    comments: [
      { id: 3, user: { username: 'wildlife_photog', avatar: 'https://picsum.photos/id/203/50/50' }, text: 'Incredible footage!' },
    ],
    shares: 203,
    downloads: 450,
  },
  {
    id: 3,
    user: { username: 'carguy', avatar: 'https://picsum.photos/id/1025/100/100' },
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
    caption: 'Just a casual drive 🔥 #cars #fast',
    song: 'Fire - The Comet is Coming',
    likes: 22700,
    views: 1100000,
    comments: [
        { id: 4, user: { username: 'speeddemon', avatar: 'https://picsum.photos/id/204/50/50' }, text: 'What a beast!' },
        { id: 5, user: { username: 'carspotter', avatar: 'https://picsum.photos/id/205/50/50' }, text: 'I wish that was my car.' },
        { id: 6, user: { username: 'gearhead', avatar: 'https://picsum.photos/id/206/50/50' }, text: 'Sounds amazing 🏎️' },
    ],
    shares: 890,
    downloads: 2100,
  },
];

const HomePage: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>(INITIAL_VIDEOS);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedVideoForComments, setSelectedVideoForComments] = useState<Video | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      const { scrollTop, clientHeight } = containerRef.current;
      const index = Math.round(scrollTop / clientHeight);
      setActiveVideoIndex(index);
    }
  }, []);

  const handleInteraction = () => {
    if (isMuted) {
      setIsMuted(false);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  const handleIncrementView = (videoId: number) => {
    setVideos(currentVideos =>
      currentVideos.map(video =>
        video.id === videoId ? { ...video, views: (video.views || 0) + 1 } : video
      )
    );
  };
  
  const handleIncrementDownload = (videoId: number) => {
    setVideos(currentVideos =>
      currentVideos.map(video =>
        video.id === videoId ? { ...video, downloads: (video.downloads || 0) + 1 } : video
      )
    );
  };

  const handleOpenComments = (video: Video) => {
    setSelectedVideoForComments(video);
  };

  const handleCloseComments = () => {
    setSelectedVideoForComments(null);
  };

  const handleAddComment = (videoId: number, commentText: string) => {
    let updatedVideos: Video[] = [];
    setVideos(currentVideos => {
        updatedVideos = currentVideos.map(video => {
        if (video.id === videoId) {
          const newComment: Comment = {
            id: Date.now(),
            user: { username: 'vous', avatar: 'https://picsum.photos/id/1005/100/100' },
            text: commentText,
          };
          const updatedComments = [...video.comments, newComment];
          return { ...video, comments: updatedComments };
        }
        return video;
      });
      return updatedVideos;
    });

    // Update the selected video state as well to re-render the modal with the new comment
    const updatedVideo = updatedVideos.find(v => v.id === videoId);
    if(updatedVideo) {
        setSelectedVideoForComments(updatedVideo);
    }
  };

  return (
    <div className="h-full w-full relative">
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-center items-center text-lg p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex space-x-6">
          <button className="font-semibold text-gray-400">Abonnements</button>
          <button className="font-bold text-white relative">
            Pour toi
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-full"></span>
          </button>
          <button className="font-semibold text-gray-400">Amis</button>
        </div>
      </div>
      <div
        ref={containerRef}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory"
      >
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={index === activeVideoIndex}
            isMuted={isMuted}
            onInteraction={handleInteraction}
            onOpenComments={() => handleOpenComments(video)}
            onIncrementView={handleIncrementView}
            onIncrementDownload={handleIncrementDownload}
          />
        ))}
      </div>
      {selectedVideoForComments && (
        <CommentsModal
          video={selectedVideoForComments}
          onClose={handleCloseComments}
          onAddComment={(commentText) => handleAddComment(selectedVideoForComments.id, commentText)}
        />
      )}
    </div>
  );
};

export default HomePage;
