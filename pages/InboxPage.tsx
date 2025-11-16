import React from 'react';
import { InboxIcon as MailIcon } from '../components/Icons';
import type { User } from '../types';

interface InboxPageProps {
  user: User | null;
  onLogin: () => void;
}

const InboxPage: React.FC<InboxPageProps> = ({ user, onLogin }) => {
  if (!user) {
    return (
      <div className="bg-black text-white h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-full max-w-sm space-y-4 mb-8 animate-pulse">
          <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1 h-4 bg-gray-700 rounded"></div>
          </div>
           <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-rose-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1 h-4 bg-gray-700 rounded"></div>
          </div>
           <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1 h-4 bg-gray-700 rounded"></div>
          </div>
        </div>
        <h1 className="text-2xl font-bold mb-2">Votre messagerie</h1>
        <p className="text-gray-400 mb-6">Inscris-toi pour discuter avec tes amis.</p>
        <button 
          onClick={onLogin}
          className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-lg text-lg w-full max-w-xs transition-transform duration-200 active:scale-95"
        >
          S'inscrire
        </button>
      </div>
    );
  }

  return (
    <div className="bg-black text-white h-full flex flex-col p-4">
       <header className="py-4">
        <h1 className="font-bold text-lg text-center">Boîte de réception</h1>
       </header>
       <div className="flex-1 flex flex-col items-center justify-center text-center">
        <MailIcon className="w-24 h-24 text-gray-700 mb-4" />
        <h2 className="text-xl font-bold mb-2">Bienvenue, @{user.username}!</h2>
        <p className="text-gray-400">Tous vos messages apparaîtront ici.</p>
       </div>
    </div>
  );
};

export default InboxPage;