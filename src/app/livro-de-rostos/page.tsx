'use client';

import { useEffect, useState } from 'react';
import { Participant, Family } from '@/lib/types';
import { getParticipants, getFamilies } from '@/lib/storage';
import PhotoGallery from '@/components/PhotoGallery';
import { BookImage, Grid, List } from 'lucide-react';

export default function PhotoBookPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    setParticipants(getParticipants());
    setFamilies(getFamilies());
  }, []);

  const familyNames = families.reduce((acc, family) => {
    acc[family.id] = family.name;
    return acc;
  }, {} as Record<string, string>);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Livro de Rostos
              </h1>
              <p className="text-gray-600">
                Conheça todos os participantes do amigo secreto
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-christmas-green text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                aria-label="Visualização em grade"
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-christmas-green text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                aria-label="Visualização em lista"
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {participants.length > 0 ? (
          viewMode === 'grid' ? (
            <PhotoGallery participants={participants} familyNames={familyNames} />
          ) : (
            <div className="space-y-4">
              {[...participants]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((participant) => (
                  <div
                    key={participant.id}
                    className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4 hover:shadow-lg transition-shadow"
                  >
                    <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                      {participant.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={participant.photo}
                          alt={participant.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">
                          {participant.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {participant.name}
                      </h3>
                      {participant.familyId && familyNames[participant.familyId] && (
                        <span className="inline-block mt-1 px-2 py-1 bg-christmas-green/10 text-christmas-green text-sm rounded-full">
                          {familyNames[participant.familyId]}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <BookImage className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 mb-4">
              Nenhum participante cadastrado ainda
            </p>
            <p className="text-sm text-gray-400">
              Adicione participantes para vê-los aqui
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
