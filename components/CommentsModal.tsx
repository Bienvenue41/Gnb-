import React, { useState } from 'react';
import type { Video } from '../types';
import { CloseIcon } from './Icons';

interface CommentsModalProps {
  video: Video;
  onClose: () => void;
  onAddComment: (commentText: string) => void;
}

const CommentsModal: React.FC<CommentsModalProps> = ({ video, onClose, onAddComment }) => {
  const [newComment, setNewComment] = useState('');

  const handlePostComment = () => {
    if (newComment.trim()) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-end z-50"
      onClick={onClose}
    >
      <div 
        className="bg-gray-900 text-white w-full h-[60%] rounded-t-2xl flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 border-b border-gray-700 flex items-center justify-center relative">
          <h2 className="font-bold text-lg">{video.comments.length} Commentaire(s)</h2>
          <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2">
            <CloseIcon className="w-6 h-6 text-gray-400" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {video.comments.map(comment => (
            <div key={comment.id} className="flex items-start space-x-3">
              <img src={comment.user.avatar} alt={comment.user.username} className="w-10 h-10 rounded-full flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-400">@{comment.user.username}</p>
                <p className="text-base">{comment.text}</p>
              </div>
            </div>
          ))}
           {video.comments.length === 0 && (
              <div className="text-center text-gray-500 pt-10">
                <p>Aucun commentaire pour l'instant.</p>
                <p className="text-sm">Soyez le premier à commenter !</p>
              </div>
            )}
        </div>

        <footer className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-3">
            <img src="https://picsum.photos/id/1005/100/100" alt="Votre avatar" className="w-10 h-10 rounded-full" />
            <input 
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Ajouter un commentaire..."
              className="flex-1 bg-gray-800 rounded-lg py-2 px-4 focus:outline-none placeholder-gray-500"
            />
            <button
              onClick={handlePostComment}
              disabled={!newComment.trim()}
              className="font-semibold text-rose-500 disabled:text-gray-500"
            >
              Publier
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

// Add this to your CSS or a style tag if you don't have a global CSS file.
// For Tailwind, you can add this to a global CSS file or configure it in tailwind.config.js
const style = document.createElement('style');
style.innerHTML = `
  @keyframes slide-up {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
  .animate-slide-up {
    animation: slide-up 0.3s ease-out;
  }
`;
document.head.appendChild(style);

export default CommentsModal;
