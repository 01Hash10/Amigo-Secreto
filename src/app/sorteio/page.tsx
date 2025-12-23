'use client';

import { useEffect, useState } from 'react';
import { Participant, DrawSession } from '@/lib/types';
import {
  getParticipants,
  getFamilies,
  getDrawSession,
  saveDrawSession,
  clearDrawSession,
} from '@/lib/storage';
import {
  performDraw,
  confirmDraw,
  getRemainingParticipants,
  isDrawComplete,
} from '@/lib/draw';
import DrawCard from '@/components/DrawCard';
import { Shuffle, RotateCcw, AlertCircle, CheckCircle, Users } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import Image from 'next/image';

type PageState = 'idle' | 'selecting' | 'drawing' | 'result' | 'complete';

export default function DrawPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [families, setFamilies] = useState<any[]>([]);
  const [session, setSession] = useState<DrawSession | null>(null);
  const [pageState, setPageState] = useState<PageState>('idle');
  const [currentParticipantId, setCurrentParticipantId] = useState<string | null>(null);
  const [drawnParticipant, setDrawnParticipant] = useState<Participant | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const loadedParticipants = getParticipants();
    const loadedFamilies = getFamilies();
    const loadedSession = getDrawSession();

    setParticipants(loadedParticipants);
    setFamilies(loadedFamilies);
    setSession(loadedSession);

    if (loadedSession) {
      if (isDrawComplete(loadedSession, loadedParticipants.length)) {
        setPageState('complete');
      } else {
        setPageState('selecting');
      }
    } else {
      setPageState('idle');
    }
  }, []);

  const handleStartNewDraw = () => {
    if (participants.length < 2) {
      setErrorMessage('É necessário pelo menos 2 participantes para realizar o sorteio.');
      return;
    }

    const newSession: DrawSession = {
      id: uuidv4(),
      draws: [],
      completedParticipantIds: [],
      createdAt: new Date().toISOString(),
      isComplete: false,
    };

    setSession(newSession);
    saveDrawSession(newSession);
    setPageState('selecting');
    setErrorMessage('');
  };

  const handleSelectParticipant = (participantId: string) => {
    setCurrentParticipantId(participantId);
    setPageState('drawing');
    setErrorMessage('');

    // Simulate drawing animation
    setTimeout(() => {
      performDrawForParticipant(participantId);
    }, 500);
  };

  const performDrawForParticipant = (participantId: string) => {
    if (!session) return;

    const result = performDraw(participantId, session, participants, families);

    if (!result.success || !result.drawnParticipant) {
      setErrorMessage(result.error || 'Erro ao realizar sorteio');
      setPageState('selecting');
      return;
    }

    setDrawnParticipant(result.drawnParticipant);
    setPageState('result');
  };

  const handleDrawAgain = () => {
    if (!currentParticipantId) return;
    setPageState('drawing');
    setTimeout(() => {
      performDrawForParticipant(currentParticipantId);
    }, 500);
  };

  const handleConfirm = () => {
    if (!session || !currentParticipantId || !drawnParticipant) return;

    const updatedSession = confirmDraw(currentParticipantId, drawnParticipant.id, session);

    // Check if draw is complete
    if (isDrawComplete(updatedSession, participants.length)) {
      updatedSession.isComplete = true;
      setPageState('complete');
    } else {
      setPageState('selecting');
    }

    setSession(updatedSession);
    saveDrawSession(updatedSession);
    setCurrentParticipantId(null);
    setDrawnParticipant(null);
  };

  const handleResetDraw = () => {
    if (confirm('Tem certeza que deseja reiniciar o sorteio? Todos os dados serão perdidos.')) {
      clearDrawSession();
      setSession(null);
      setPageState('idle');
      setCurrentParticipantId(null);
      setDrawnParticipant(null);
      setErrorMessage('');
    }
  };

  const remainingParticipants = session ? getRemainingParticipants(participants, session) : [];
  const isSelfDraw = drawnParticipant && currentParticipantId === drawnParticipant.id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sorteio</h1>
          <p className="text-gray-600">
            Cada participante realiza seu próprio sorteio
          </p>
        </div>

        {participants.length < 2 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-yellow-800 font-medium">
                Participantes insuficientes
              </p>
              <p className="text-yellow-700 text-sm mt-1">
                É necessário pelo menos 2 participantes para realizar o sorteio.
              </p>
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-800">{errorMessage}</p>
          </div>
        )}

        {/* Idle State - Start New Draw */}
        {pageState === 'idle' && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <Shuffle className="w-16 h-16 mx-auto text-christmas-red mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Iniciar Novo Sorteio
            </h2>
            <p className="text-gray-600 mb-6">
              Cada participante fará seu próprio sorteio de forma privada
            </p>
            <button
              onClick={handleStartNewDraw}
              disabled={participants.length < 2}
              className="px-8 py-3 bg-christmas-red text-white rounded-lg hover:bg-christmas-red/90 transition-colors text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Iniciar Sorteio
            </button>
          </div>
        )}

        {/* Selecting State - Choose Participant */}
        {pageState === 'selecting' && session && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Selecione seu nome para sortear
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {remainingParticipants.length} de {participants.length} ainda precisam sortear
                </p>
              </div>
              <button
                onClick={handleResetDraw}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {remainingParticipants.map((participant) => (
                <button
                  key={participant.id}
                  onClick={() => handleSelectParticipant(participant.id)}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-christmas-green hover:bg-christmas-green/5 transition-all group"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                      {participant.photo ? (
                        <Image
                          src={participant.photo}
                          alt={participant.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-400">
                          {participant.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="font-medium text-gray-900 group-hover:text-christmas-green">
                      {participant.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Drawing State - Animation */}
        {pageState === 'drawing' && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <Shuffle className="w-16 h-16 mx-auto text-christmas-red animate-spin mb-4" />
            <p className="text-xl text-gray-900">Sorteando...</p>
          </div>
        )}

        {/* Result State - Show Drawn Participant */}
        {pageState === 'result' && drawnParticipant && (
          <DrawCard
            drawnParticipant={drawnParticipant}
            onDrawAgain={isSelfDraw ? handleDrawAgain : undefined}
            onConfirm={handleConfirm}
            canDrawAgain={!!isSelfDraw}
          />
        )}

        {/* Complete State - All Done */}
        {pageState === 'complete' && session && (
          <div className="bg-white rounded-lg shadow p-8">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 mx-auto text-christmas-green mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Sorteio Completo!
              </h2>
              <p className="text-gray-600 mb-6">
                Todos os participantes já realizaram seus sorteios
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-center gap-2 text-gray-700 mb-4">
                  <Users className="w-5 h-5" />
                  <span className="font-semibold">
                    {session.draws.length} sorteios realizados
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Cada participante já sabe quem tirou. Mantenha o segredo até a data combinada!
                </p>
              </div>

              <button
                onClick={handleResetDraw}
                className="px-6 py-3 bg-christmas-red text-white rounded-lg hover:bg-christmas-red/90 transition-colors flex items-center justify-center gap-2 mx-auto"
              >
                <RotateCcw className="w-5 h-5" />
                Iniciar Novo Sorteio
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
