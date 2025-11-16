import React, { useState } from 'react';
import type { Page } from '../types';

interface CustomDomainPageProps {
  setActivePage: (page: Page) => void;
}

const CustomDomainPage: React.FC<CustomDomainPageProps> = ({ setActivePage }) => {
    const [domain, setDomain] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    
    const handleSave = () => {
        if (!domain) {
            alert("Veuillez entrer un nom de domaine.");
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
        }, 2000);
    };

    return (
        <div className="bg-black text-white h-full overflow-y-auto">
            <header className="p-4 flex items-center sticky top-0 bg-black z-10 border-b border-gray-800">
                <button onClick={() => setActivePage('Profile')} className="w-10 h-10 flex items-center justify-center text-2xl font-light">
                    &lt;
                </button>
                <h1 className="font-bold text-lg text-center flex-1 -ml-10">Domaine personnalisé</h1>
            </header>

            <div className="p-6 space-y-6">
                <div>
                    <h2 className="text-xl font-bold mb-1">Connectez votre domaine</h2>
                    <p className="text-gray-400">Donnez à votre profil une adresse web professionnelle.</p>
                </div>
                
                {isSuccess ? (
                    <div className="bg-green-900/50 border border-green-500 text-green-300 p-4 rounded-lg text-center">
                        <p className="font-bold">Domaine sauvegardé !</p>
                        <p className="text-sm">Votre domaine <span className="font-mono">{domain}</span> est maintenant en cours de configuration. Cela peut prendre jusqu'à 24 heures.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="domain" className="block text-sm font-bold text-gray-300 mb-2">Votre nom de domaine</label>
                            <input
                                type="text"
                                id="domain"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                placeholder="par exemple, votredomaine.com"
                                className="w-full bg-gray-800 text-white placeholder-gray-500 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-rose-500"
                                disabled={isLoading}
                            />
                        </div>

                        <button
                            onClick={handleSave}
                            disabled={isLoading || !domain}
                            className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-rose-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg text-lg transition-colors flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Vérification...
                                </>
                            ) : `Sauvegarder le domaine`}
                        </button>
                    </div>
                )}


                <div className="bg-gray-800 p-4 rounded-lg space-y-4">
                    <h3 className="font-bold text-lg">Instructions de configuration</h3>
                    <p className="text-sm text-gray-400">Pour que votre domaine fonctionne, vous devez configurer vos enregistrements DNS chez votre fournisseur de domaine (par exemple, GoDaddy, Namecheap, etc.).</p>
                    
                    <div>
                        <p className="text-gray-300 font-semibold mb-1">Étape 1: CNAME Record</p>
                        <p className="text-sm text-gray-400">Créez un enregistrement CNAME pour votre sous-domaine `www`.</p>
                        <div className="bg-gray-900 p-3 rounded-md mt-2 font-mono text-sm text-lime-300">
                            <p>Type: CNAME</p>
                            <p>Host: www</p>
                            <p>Points to: domains.gnbvideo.com</p>
                        </div>
                    </div>
                     <div>
                        <p className="text-gray-300 font-semibold mb-1">Étape 2: A Record</p>
                        <p className="text-sm text-gray-400">Créez un enregistrement A pour votre domaine racine (@).</p>
                        <div className="bg-gray-900 p-3 rounded-md mt-2 font-mono text-sm text-lime-300">
                            <p>Type: A</p>
                            <p>Host: @</p>
                            <p>Points to: 76.76.21.21</p>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500 pt-3 border-t border-gray-700">Les modifications DNS peuvent prendre jusqu'à 48 heures pour se propager dans le monde entier. Notre système vérifiera automatiquement l'état de votre domaine.</p>
                </div>

            </div>
        </div>
    );
};

export default CustomDomainPage;