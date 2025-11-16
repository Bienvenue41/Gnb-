import React, { useState } from 'react';
import type { Page } from '../types';

interface MtnDepositPageProps {
  setActivePage: (page: Page) => void;
}

const MtnDepositPage: React.FC<MtnDepositPageProps> = ({ setActivePage }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDeposit = () => {
    if (!phoneNumber || !amount || parseFloat(amount) <= 0) {
      alert('Veuillez entrer un numéro de téléphone et un montant valides.');
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="bg-black text-white h-full flex flex-col items-center justify-center p-6 text-center">
        <svg className="w-20 h-20 text-green-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <h2 className="text-2xl font-bold mb-2">Dépôt réussi !</h2>
        <p className="text-gray-400 mb-8">Le montant de {amount} FCFA a été ajouté à votre solde.</p>
        <button
          onClick={() => setActivePage('Monetization')}
          className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
        >
          Retour à la monétisation
        </button>
      </div>
    );
  }

  const quickAmounts = [500, 1000, 2500, 5000];

  return (
    <div className="bg-black text-white h-full overflow-y-auto">
      <header className="p-4 flex items-center sticky top-0 bg-black z-10 border-b border-gray-800">
        <button onClick={() => setActivePage('Monetization')} className="w-10 h-10 flex items-center justify-center text-2xl font-light">
          &lt;
        </button>
        <h1 className="font-bold text-lg text-center flex-1 -ml-10">Dépôt MTN Momo+</h1>
      </header>

      <div className="p-6 space-y-6">
        <div className="text-center">
          <div className="w-20 h-12 bg-[#ffcb00] rounded-lg mx-auto mb-4 flex items-center justify-center">
            <span className="text-black font-extrabold text-lg">MTN</span>
          </div>
          <p className="text-gray-400">
            Vous recevrez une notification sur votre téléphone pour valider la transaction.
          </p>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-gray-300 mb-2">Numéro de téléphone MTN</label>
          <input
            type="tel"
            id="phone"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Ex: 05 XX XX XX XX"
            className="w-full bg-gray-800 text-white placeholder-gray-500 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-bold text-gray-300 mb-2">Montant du dépôt (FCFA)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Entrez le montant"
            className="w-full bg-gray-800 text-white placeholder-gray-500 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            disabled={isLoading}
          />
          <div className="grid grid-cols-4 gap-2 mt-3">
            {quickAmounts.map(qAmount => (
              <button
                key={qAmount}
                onClick={() => setAmount(String(qAmount))}
                disabled={isLoading}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
              >
                {qAmount}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleDeposit}
          disabled={isLoading || !phoneNumber || !amount}
          className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-800 disabled:cursor-not-allowed text-black font-bold py-4 px-4 rounded-lg text-lg transition-colors flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Traitement...
            </>
          ) : `Confirmer le dépôt de ${amount || '...'} FCFA`}
        </button>
      </div>
    </div>
  );
};

export default MtnDepositPage;