'use client';

import { useState } from 'react';
import { useB402Payment } from '@/hooks/useB402Payment';
import { Button } from '@/components/ui/Button';
import { CurrencyDollarIcon } from '@heroicons/react/24/solid';

interface TipCreatorProps {
  creatorAddress: string;
  creatorName: string;
}

const PRESET_AMOUNTS = ['0.01', '0.05', '0.1'];

export function TipCreator({ creatorAddress, creatorName }: TipCreatorProps) {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { pay } = useB402Payment();

  const handleTip = async () => {
    if (!amount) return;
    
    try {
      setIsLoading(true);
      await pay({
        amount,
        recipientAddress: creatorAddress,
      });
      setAmount('');
      setMessage('');
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-4">Support {creatorName}</h3>
      
      <div className="grid grid-cols-3 gap-2 mb-4">
        {PRESET_AMOUNTS.map((preset) => (
          <button
            key={preset}
            onClick={() => setAmount(preset)}
            className={`py-2 px-4 rounded-lg border ${
              amount === preset
                ? 'border-coffee-warm bg-coffee-warm/10 text-coffee-warm'
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            {preset} BNB
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Custom Amount (BNB)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-coffee-warm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Message (optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Add a message..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-coffee-warm"
            rows={3}
          />
        </div>

        <Button
          onClick={handleTip}
          disabled={!amount || isLoading}
          className="w-full"
        >
          <CurrencyDollarIcon className="h-5 w-5 mr-2" />
          {isLoading ? 'Sending...' : 'Send Tip'}
        </Button>
      </div>
    </div>
  );
}
