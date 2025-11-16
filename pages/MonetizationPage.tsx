import React, { useState } from 'react';
import type { Page } from '../types';
import { GiftIcon, CrownIcon } from '../components/Icons';

interface MonetizationPageProps {
  setActivePage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string; value: string; change?: string; }> = ({ title, value, change }) => (
    <div className="bg-gray-800 p-4 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        {change && <p className="text-sm text-green-400">{change}</p>}
    </div>
);

const PaymentOption: React.FC<{ name: string; brandColor: string; onClick: () => void; }> = ({ name, brandColor, onClick }) => (
    <button
        onClick={onClick}
        className="w-full bg-gray-700 hover:bg-gray-600 font-semibold py-3 px-4 rounded-lg flex items-center space-x-4 transition-colors text-left"
    >
        <div className={`w-10 h-6 rounded-md flex-shrink-0`} style={{ backgroundColor: brandColor }}></div>
        <span className="flex-1">{name}</span>
        <span className="text-gray-500 text-xl font-light">&gt;</span>
    </button>
);

const MonetizationToggle: React.FC<{
  Icon: React.FC<{className?: string}>;
  title: string;
  description: string;
  isEnabled: boolean;
  onToggle: () => void;
}> = ({ Icon, title, description, isEnabled, onToggle }) => (
  <div className="bg-gray-800 p-4 rounded-lg flex items-center">
    <Icon className="w-8 h-8 mr-4 text-rose-400 flex-shrink-0" />
    <div className="flex-1">
      <h4 className="font-bold">{title}</h4>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
    <div className="flex flex-col items-center ml-4">
      <button onClick={onToggle} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${isEnabled ? 'bg-green-500' : 'bg-gray-600'}`}>
        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
      <span className={`text-xs font-semibold mt-1 ${isEnabled ? 'text-green-400' : 'text-gray-500'}`}>
        {isEnabled ? 'Activé' : 'Désactivé'}
      </span>
    </div>
  </div>
);


const MonetizationPage: React.FC<MonetizationPageProps> = ({ setActivePage }) => {
  const [tippingEnabled, setTippingEnabled] = useState(false);
  const [subscriptionsEnabled, setSubscriptionsEnabled] = useState(true);
    
  return (
    <div className="bg-black text-white h-full overflow-y-auto">
        <header className="p-4 flex items-center sticky top-0 bg-black z-10 border-b border-gray-800">
            <button onClick={() => setActivePage('Profile')} className="w-10 h-10 flex items-center justify-center text-2xl font-light">
                &lt;
            </button>
            <h1 className="font-bold text-lg text-center flex-1 -ml-10">Monétisation</h1>
        </header>

        <div className="p-4 space-y-6">
            <div className="bg-gradient-to-r from-rose-500 to-pink-500 p-6 rounded-lg text-center">
                <p className="text-sm text-white/80">Solde actuel</p>
                <p className="text-4xl font-bold mt-1">1,234.56 FCFA</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <StatCard title="Abonnés payants" value="152" change="+12 ce mois-ci" />
                <StatCard title="Revenus du mois" value="450.80 FCFA" change="+25.5%" />
            </div>

            <div>
                <h2 className="text-lg font-bold mb-2">Activer de nouvelles sources de revenus</h2>
                <div className="space-y-3">
                    <MonetizationToggle
                        Icon={GiftIcon}
                        title="Pourboires sur les vidéos"
                        description="Permettez aux spectateurs de vous envoyer des pourboires."
                        isEnabled={tippingEnabled}
                        onToggle={() => setTippingEnabled(!tippingEnabled)}
                    />
                    <MonetizationToggle
                        Icon={CrownIcon}
                        title="Abonnements Exclusifs"
                        description="Proposez un abonnement payant pour du contenu exclusif."
                        isEnabled={subscriptionsEnabled}
                        onToggle={() => setSubscriptionsEnabled(!subscriptionsEnabled)}
                    />
                </div>
            </div>

            <div>
                <h2 className="text-lg font-bold mb-2">Options de dépôt</h2>
                <div className="bg-gray-800 p-4 rounded-lg space-y-3">
                    <PaymentOption 
                        name="Dépôt par MTN Momo+" 
                        brandColor="#ffcb00"
                        onClick={() => setActivePage('MtnDeposit')}
                    />
                    <PaymentOption 
                        name="Dépôt par Moov Momo" 
                        brandColor="#0073b3"
                        onClick={() => alert("La fonctionnalité de dépôt par Moov Momo n'est pas encore implémentée.")}
                    />
                    <PaymentOption 
                        name="Dépôt par Orange Money" 
                        brandColor="#ff7900"
                        onClick={() => alert("La fonctionnalité de dépôt par Orange Money n'est pas encore implémentée.")}
                    />
                </div>
            </div>

            <div>
                <h2 className="text-lg font-bold mb-2">Revenus par téléchargement</h2>
                <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-400">Total des téléchargements</p>
                            <p className="text-2xl font-bold">789</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-400">Revenus générés</p>
                            <p className="text-2xl font-bold">123.45 FCFA</p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-gray-700">
                        Les créateurs sont rémunérés lorsque les utilisateurs téléchargent des vidéos pour les regarder hors ligne.
                    </p>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-bold mb-2">Suivi des revenus</h2>
                <div className="bg-gray-800 p-4 rounded-lg h-48 flex items-center justify-center">
                    <p className="text-gray-500">Graphique des revenus à venir</p>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-bold mb-2">Options de retrait</h2>
                <div className="bg-gray-800 p-4 rounded-lg space-y-3">
                    <p className="text-sm text-gray-400">Sélectionnez une méthode pour retirer votre solde.</p>
                     <PaymentOption 
                        name="Retrait par MTN Momo+" 
                        brandColor="#ffcb00"
                        onClick={() => alert("La fonctionnalité de retrait par MTN Momo+ n'est pas encore implémentée.")}
                    />
                    <PaymentOption 
                        name="Retrait par Moov Momo" 
                        brandColor="#0073b3"
                        onClick={() => alert("La fonctionnalité de retrait par Moov Momo n'est pas encore implémentée.")}
                    />
                    <PaymentOption 
                        name="Retrait par Orange Money" 
                        brandColor="#ff7900"
                        onClick={() => alert("La fonctionnalité de retrait par Orange Money n'est pas encore implémentée.")}
                    />
                </div>
            </div>
            
        </div>
    </div>
  );
};

export default MonetizationPage;