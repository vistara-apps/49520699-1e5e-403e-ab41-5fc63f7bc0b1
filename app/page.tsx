'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TipCreator } from '@/components/TipCreator';
import { CreatorCard } from '@/components/CreatorCard';
import { useAccount } from 'wagmi';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <main className="min-h-screen">
      <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-xl fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-coffee-warm">Hello Coffee</h1>
          </div>
          <ConnectButton />
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Support Creators
            <span className="text-coffee-warm"> Directly</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Send instant tips on BSC with near-zero fees. Creators receive 97.5% of tips directly to their wallet.
          </p>
        </div>

        {isConnected ? (
          <div className="grid md:grid-cols-2 gap-8">
            <CreatorCard
              name="Alice's Art"
              address="0x1234...5678"
              description="Digital artist creating unique NFT collections"
              image="/creators/alice.jpg"
            />
            <TipCreator
              creatorAddress="0x1234567890123456789012345678901234567890"
              creatorName="Alice's Art"
            />
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-400 mb-4">Connect your wallet to start supporting creators</p>
            <div className="inline-block">
              <ConnectButton />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
