import React, { useState } from 'react';
import type { User } from '../types';
import { GoogleIcon, ProfileIcon, CloseIcon } from './Icons';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

const MOCK_ACCOUNTS: { name: string; email: string; avatar: string; }[] = [
  { name: 'John Doe', email: 'john.doe@gmail.com', avatar: 'https://picsum.photos/seed/johndoe/100/100' },
  { name: 'Jane Smith', email: 'jane.smith@gmail.com', avatar: 'https://picsum.photos/seed/janesmith/100/100' },
];

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLoginSuccess }) => {
  const [view, setView] = useState<'options' | 'google' | 'email'>('options');
  const [emailOrPhone, setEmailOrPhone] = useState<'phone' | 'email'>('phone');
  const [inputValue, setInputValue] = useState('');

  const handleAccountSelect = (account: { name: string; email: string; avatar: string; }) => {
    const newUser: User = {
      username: account.email.split('@')[0].replace('.', '_'),
      avatar: account.avatar,
    };
    onLoginSuccess(newUser);
  };

  const handleEmailPhoneSignUp = () => {
    if (!inputValue.trim()) {
        alert('Veuillez entrer une information valide.');
        return;
    }
    const username = emailOrPhone === 'email' 
        ? inputValue.split('@')[0].replace(/[^a-zA-Z0-9]/g, '_')
        : `user_${inputValue.replace(/[^0-9]/g, '').slice(-4)}`;
    
    const newUser: User = {
      username,
      avatar: `https://picsum.photos/seed/${username}/100/100`,
    };
    onLoginSuccess(newUser);
  };

  const renderOptionsView = () => (
    <>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">S'inscrire sur GNB Vidéo</h2>
        <p className="text-gray-600 mt-1">Créez un profil, suivez d'autres comptes, créez vos propres vidéos, et bien plus encore.</p>
      </div>
      <div className="space-y-3">
        <button onClick={() => setView('email')} className="w-full flex items-center space-x-4 p-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors">
          <ProfileIcon className="w-6 h-6 text-gray-700" />
          <span className="font-semibold">Utiliser téléphone / e-mail</span>
        </button>
        <button onClick={() => setView('google')} className="w-full flex items-center space-x-4 p-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors">
          <GoogleIcon className="w-6 h-6" />
          <span className="font-semibold">Continuer avec Google</span>
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-6 text-center">
        En continuant, vous acceptez nos <a href="#" className="font-semibold text-gray-800">Conditions d'utilisation</a> et reconnaissez avoir lu notre <a href="#" className="font-semibold text-gray-800">Politique de confidentialité</a>.
      </p>
      <div className="mt-6 pt-4 border-t border-gray-200 text-center">
        <p className="text-gray-600">Vous avez déjà un compte ? <a href="#" className="text-rose-500 font-semibold">Connexion</a></p>
      </div>
    </>
  );

  const renderGoogleView = () => (
    <>
      <button onClick={() => setView('options')} className="absolute top-4 left-4 p-2 rounded-full hover:bg-gray-200">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
      </button>
      <div className="flex justify-center items-center flex-col mb-4 pt-4">
        <GoogleIcon className="w-8 h-8 mb-2" />
        <h2 className="text-2xl font-bold">Choisir un compte</h2>
      </div>
      <div className="space-y-3">
        {MOCK_ACCOUNTS.map((account) => (
          <button key={account.email} onClick={() => handleAccountSelect(account)} className="w-full flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-100 border border-gray-300 transition-colors">
            <img src={account.avatar} alt={account.name} className="w-10 h-10 rounded-full" />
            <div className="text-left">
              <p className="font-semibold">{account.name}</p>
              <p className="text-sm text-gray-500">{account.email}</p>
            </div>
          </button>
        ))}
        <button className="w-full flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-100 border border-gray-300 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            <ProfileIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold">Utiliser un autre compte</p>
          </div>
        </button>
      </div>
    </>
  );

  const renderEmailPhoneView = () => (
    <>
       <button onClick={() => setView('options')} className="absolute top-4 left-4 p-2 rounded-full hover:bg-gray-200">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
       </button>
       <div className="text-center mb-6 pt-4">
        <h2 className="text-2xl font-bold">S'inscrire</h2>
       </div>
       <div className="flex border-b border-gray-300 mb-4">
        <button onClick={() => { setEmailOrPhone('phone'); setInputValue(''); }} className={`flex-1 pb-2 text-center font-semibold ${emailOrPhone === 'phone' ? 'text-black border-b-2 border-black' : 'text-gray-500'}`}>Téléphone</button>
        <button onClick={() => { setEmailOrPhone('email'); setInputValue(''); }} className={`flex-1 pb-2 text-center font-semibold ${emailOrPhone === 'email' ? 'text-black border-b-2 border-black' : 'text-gray-500'}`}>E-mail</button>
       </div>
       <div>
        {emailOrPhone === 'phone' ? (
             <div>
                <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Numéro de téléphone</label>
                <input type="tel" id="phone" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Votre numéro de téléphone" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"/>
             </div>
        ) : (
             <div>
                <label htmlFor="email" className="text-sm font-semibold text-gray-700">Adresse e-mail</label>
                <input type="email" id="email" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Votre adresse e-mail" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"/>
             </div>
        )}
        <button onClick={handleEmailPhoneSignUp} className="w-full bg-rose-500 text-white font-bold py-3 rounded-md mt-4 hover:bg-rose-600 disabled:bg-gray-300" disabled={!inputValue.trim()}>S'inscrire</button>
       </div>
    </>
  );

  const renderView = () => {
    switch (view) {
      case 'google': return renderGoogleView();
      case 'email': return renderEmailPhoneView();
      default: return renderOptionsView();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="relative bg-white rounded-lg p-6 w-full max-w-sm text-black shadow-2xl animate-fade-in-up">
        <button onClick={onClose} className="absolute top-2 right-2 p-2 rounded-full hover:bg-gray-200">
            <CloseIcon className="w-5 h-5 text-gray-500" />
        </button>
        {renderView()}
      </div>
    </div>
  );
};

// Simple animation
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.3s ease-out;
  }
`;
document.head.appendChild(style);

export default AuthModal;