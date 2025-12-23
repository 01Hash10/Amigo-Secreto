'use client';

import { Participant } from '@/lib/types';
import { Gift, RefreshCw } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface DrawCardProps {
  drawnParticipant: Participant;
  onDrawAgain?: () => void;
  onConfirm: () => void;
  canDrawAgain?: boolean;
}

export default function DrawCard({
  drawnParticipant,
  onDrawAgain,
  onConfirm,
  canDrawAgain = false,
}: DrawCardProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsRevealed(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-auto">
      <div className="text-center">
        <div className="mb-6">
          <Gift className="w-16 h-16 mx-auto text-christmas-red animate-bounce" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Você tirou...
        </h2>

        <div
          className={`transition-all duration-700 ${
            isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200 ring-4 ring-christmas-gold">
            {drawnParticipant.photo ? (
              <Image
                src={drawnParticipant.photo}
                alt={drawnParticipant.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-400">
                {drawnParticipant.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <p className="text-3xl font-bold text-christmas-green mb-2">
            {drawnParticipant.name}
          </p>

          {canDrawAgain && (
            <p className="text-sm text-gray-600 mb-6">
              Você tirou a si mesmo! Pode sortear novamente.
            </p>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          {canDrawAgain && onDrawAgain && (
            <button
              onClick={onDrawAgain}
              className="flex-1 px-6 py-3 bg-christmas-gold text-white rounded-lg hover:bg-christmas-gold/90 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Sortear Novamente
            </button>
          )}
          {!canDrawAgain && (
            <button
              onClick={onConfirm}
              className="flex-1 px-6 py-3 bg-christmas-green text-white rounded-lg hover:bg-christmas-green/90 transition-colors"
            >
              Confirmar
            </button>
          )}
        </div>

        <p className="text-xs text-gray-500 mt-4">
          Não conte para ninguém quem você tirou!
        </p>
      </div>
    </div>
  );
}
