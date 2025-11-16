import React from 'react';
import { PlayIcon, MonetizationIcon, LiveIcon, DownloadIcon } from '../components/Icons';

interface LandingPageProps {
  onEnterApp: () => void;
}

const FeatureCard: React.FC<{ Icon: React.FC<{className?:string}>, title: string, description: string }> = ({ Icon, title, description }) => (
    <div className="bg-white/10 p-6 rounded-lg text-center backdrop-blur-sm">
        <Icon className="w-12 h-12 mx-auto mb-4 text-rose-400" />
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
    </div>
);

const GooglePlayBadge: React.FC = () => (
    <a href="https://play.google.com/store/apps" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-black text-white rounded-lg px-5 py-2.5 hover:bg-gray-800 transition-transform duration-200 transform hover:scale-105 shadow-lg">
      <svg className="w-7 h-7 mr-3" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M96.1,64l-64,64V384l64,64,256-128V192Z" fill="#43a047" />
          <path d="M352.1,192l-160,83.4,160,83.4V192Z" fill="#1e88e5" />
          <path d="M96.1,64,352.1,192,231.5,256Z" fill="#fdd835" />
          <path d="M231.5,256,352.1,320,96.1,448Z" fill="#f4511e" />
      </svg>
      <div className="text-left">
        <div className="text-xs uppercase">Disponible sur</div>
        <div className="text-xl font-semibold -mt-1">Google Play</div>
      </div>
    </a>
);


const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-y-auto">
      <div className="relative h-screen flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="relative z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-pink-500">
                GNB Vidéo
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-8">
                Votre scène. Votre histoire. Votre public. Partagez votre passion avec le monde.
            </p>
            <button
                onClick={onEnterApp}
                className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 px-10 rounded-full text-lg transition-transform duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-rose-500/30"
            >
                Lancer l'application
            </button>
        </div>
      </div>
      
      <section id="features" className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-12">Tout ce dont vous avez besoin pour briller</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FeatureCard 
                    Icon={PlayIcon}
                    title="Téléchargements illimités"
                    description="Partagez autant de vidéos que vous le souhaitez, sans limites. Votre créativité est la seule frontière."
                />
                <FeatureCard 
                    Icon={LiveIcon}
                    title="Diffusion en direct"
                    description="Connectez-vous avec votre public en temps réel. Lancez un direct en un seul clic."
                />
                <FeatureCard 
                    Icon={MonetizationIcon}
                    title="Outils de monétisation"
                    description="Gagnez de l'argent grâce à votre contenu avec des pourboires, des abonnements et plus encore."
                />
                 <FeatureCard 
                    Icon={DownloadIcon}
                    title="Vidéos hors ligne"
                    description="Téléchargez vos vidéos préférées pour les regarder n'importe où, n'importe quand, même sans connexion internet."
                />
            </div>
        </div>
      </section>

      <section id="download" className="py-20 px-4 bg-gray-900/50">
          <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold mb-4">Emportez GNB Vidéo partout</h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                  Profitez de notre application complète sur le Web ou téléchargez-la sur votre appareil Android pour une expérience optimisée. L'inscription est obligatoire et peut se faire par e-mail ou téléphone.
              </p>
              <GooglePlayBadge />
          </div>
      </section>

      <footer className="bg-gray-900 text-center py-6">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} GNB Vidéo. Tous droits réservés.</p>
      </footer>
       <style>{`
          .bg-grid-pattern {
            background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
            background-size: 2rem 2rem;
          }
       `}</style>
    </div>
  );
};

export default LandingPage;