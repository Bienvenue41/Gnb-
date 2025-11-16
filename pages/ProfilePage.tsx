import React, { useState } from 'react';
import type { Page, User } from '../types';
import { MonetizationIcon, UsersIcon, GiftIcon, DomainIcon, LinkIcon } from '../components/Icons';
import EditProfileModal from '../components/EditProfileModal';
import DonationModal from '../components/DonationModal';

interface ProfilePageProps {
  user: User | null;
  onLogin: () => void;
  onUpdateUser: (user: User) => void;
  setActivePage: (page: Page) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogin, onUpdateUser, setActivePage }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [copyButtonText, setCopyButtonText] = useState('Partager le profil');

  const handleDonate = (amount: number) => {
    // In a real app, this would trigger a payment flow.
    // For now, just an alert.
    alert(`Merci pour votre don de ${amount} FCFA !`);
    setIsDonationModalOpen(false);
  };

  const handleShareProfile = () => {
    if (!user) return;
    const profileUrl = `${window.location.origin}?profile=${user.username}`;
    navigator.clipboard.writeText(profileUrl).then(() => {
        setCopyButtonText('Copié !');
        setTimeout(() => setCopyButtonText('Partager le profil'), 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Impossible de copier le lien.');
    });
  };

  if (!user) {
    return (
      <div className="bg-black text-white h-full flex flex-col items-center justify-center text-center p-12">
        <h2 className="text-xl font-bold mb-2">Inscris-toi sur GNB Vidéo</h2>
        <p className="text-gray-400 mb-6 max-w-xs">Inscris-toi pour aimer et commenter des vidéos, et plus encore.</p>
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
    <>
      <div className="bg-black text-white h-full overflow-y-auto">
        <header className="p-4 flex justify-between items-center">
          <div className="w-6"></div>
          <h1 className="font-bold text-lg">Profil</h1>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
        </header>
        
        <div className="flex flex-col items-center pt-4 pb-4">
          <img src={user.avatar} alt="User Avatar" className="w-24 h-24 rounded-full object-cover mb-2" />
          <p className="font-semibold text-lg">@{user.username}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-2 px-4 pb-2">
            <button 
                onClick={() => setIsEditModalOpen(true)}
                className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
            >
                Modifier le profil
            </button>
             <button 
                onClick={handleShareProfile}
                className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center text-sm"
            >
                <LinkIcon className="w-4 h-4 mr-2" />
                <span>{copyButtonText}</span>
            </button>
        </div>
         <div className="px-4 pb-4">
            <button 
                onClick={() => setIsDonationModalOpen(true)}
                className="w-full flex items-center justify-center bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
                <GiftIcon className="w-5 h-5 mr-2" />
                Faire un don
            </button>
        </div>


        <div className="flex justify-around items-center text-center pb-4 border-b border-t border-gray-800">
          <div>
            <p className="font-bold text-lg">0</p>
            <p className="text-gray-400 text-sm">Abonnements</p>
          </div>
          <div>
            <p className="font-bold text-lg">0</p>
            <p className="text-gray-400 text-sm">Abonnés</p>
          </div>
          <div>
            <p className="font-bold text-lg">0</p>
            <p className="text-gray-400 text-sm">J'aime</p>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <button 
            onClick={() => setActivePage('Monetization')}
            className="w-full bg-gray-800 hover:bg-gray-700 rounded-lg p-4 flex items-center transition-colors"
          >
            <MonetizationIcon className="w-6 h-6 mr-4 text-rose-500" />
            <div className="text-left">
              <h3 className="font-bold">Outils de monétisation</h3>
              <p className="text-sm text-gray-400">Suivi des revenus et paiements</p>
            </div>
            <span className="ml-auto text-gray-500 text-2xl font-light">&gt;</span>
          </button>
          <button 
            onClick={() => setActivePage('UserManagement')}
            className="w-full bg-gray-800 hover:bg-gray-700 rounded-lg p-4 flex items-center transition-colors"
          >
            <UsersIcon className="w-6 h-6 mr-4 text-cyan-500" />
            <div className="text-left">
              <h3 className="font-bold">Gestion des utilisateurs</h3>
              <p className="text-sm text-gray-400">Gérer les comptes et permissions</p>
            </div>
            <span className="ml-auto text-gray-500 text-2xl font-light">&gt;</span>
          </button>
          <button 
            onClick={() => setActivePage('CustomDomain')}
            className="w-full bg-gray-800 hover:bg-gray-700 rounded-lg p-4 flex items-center transition-colors"
          >
            <DomainIcon className="w-6 h-6 mr-4 text-lime-500" />
            <div className="text-left">
              <h3 className="font-bold">Domaine personnalisé</h3>
              <p className="text-sm text-gray-400">Liez votre propre domaine à votre profil.</p>
            </div>
            <span className="ml-auto text-gray-500 text-2xl font-light">&gt;</span>
          </button>
        </div>
      </div>
      {isEditModalOpen && (
        <EditProfileModal 
          user={user} 
          onClose={() => setIsEditModalOpen(false)}
          onSave={(updatedUser) => {
            onUpdateUser(updatedUser);
            setIsEditModalOpen(false);
          }}
        />
      )}
      {isDonationModalOpen && user && (
        <DonationModal
          creator={user}
          onClose={() => setIsDonationModalOpen(false)}
          onConfirm={handleDonate}
        />
      )}
    </>
  );
};

export default ProfilePage;