import React, { useState } from 'react';
import type { User } from '../types';
import { GiftIcon, CloseIcon } from './Icons';

interface DonationModalProps {
  creator: User;
  onClose: () => void;
  onConfirm: (amount: number) => void;
}

const DonationModal: React.FC<DonationModalProps> = ({ creator, onClose, onConfirm }) => {
  const presetAmounts = [500, 1000, 2500];
  const [selectedAmount, setSelectedAmount] = useState<number>(presetAmounts[0]);
  const [customAmount, setCustomAmount] = useState('');

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(value);
    if (value) {
      setSelectedAmount(0); // Deselect preset
    } else if (presetAmounts.length > 0) {
      setSelectedAmount(presetAmounts[0]);
    }
  };

  const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedAmount;

  const handleConfirm = () => {
    if (finalAmount > 0) {
      onConfirm(finalAmount);
    } else {
      alert("Veuillez sélectionner ou entrer un montant valide.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Faire un don</h2>
          <button onClick={onClose}>
            <CloseIcon className="w-6 h-6 text-gray-400" />
          </button>
        </div>
        
        <div className="flex flex-col items-center mb-6">
          <img src={creator.avatar} alt={creator.username} className="w-20 h-20 rounded-full object-cover mb-2" />
          <p className="font-semibold text-white">Soutenir @{creator.username}</p>
        </div>

        <div className="mb-4">
          <label className="block text-gray-400 text-sm font-bold mb-2">Sélectionner un montant (FCFA)</label>
          <div className="grid grid-cols-3 gap-2">
            {presetAmounts.map(amount => (
              <button 
                key={amount}
                onClick={() => handleAmountSelect(amount)}
                className={`py-3 rounded-lg font-semibold transition-colors ${selectedAmount === amount ? 'bg-rose-500 text-white' : 'bg-gray-700 text-gray-200'}`}
              >
                {amount}
              </button>
            ))}
          </div>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-700" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gray-800 px-2 text-gray-500 text-sm">OU</span>
          </div>
        </div>


        <div className="mb-6">
          <label htmlFor="customAmount" className="block text-gray-400 text-sm font-bold mb-2">Entrer un montant personnalisé</label>
          <input 
            type="number" 
            id="customAmount"
            value={customAmount}
            onChange={handleCustomAmountChange}
            placeholder="Montant en FCFA"
            className="w-full bg-gray-700 text-white rounded-lg py-3 px-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <button 
          onClick={handleConfirm}
          disabled={!finalAmount || finalAmount <= 0}
          className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-rose-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg text-lg transition-colors flex items-center justify-center"
        >
          <GiftIcon className="w-5 h-5 mr-2" />
          Faire un don de {finalAmount > 0 ? `${finalAmount} FCFA` : '...'}
        </button>
      </div>
    </div>
  );
};

export default DonationModal;