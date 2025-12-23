'use client';

import { Participant } from '@/lib/types';
import Image from 'next/image';

interface PhotoGalleryProps {
  participants: Participant[];
  familyNames: Record<string, string>;
}

export default function PhotoGallery({ participants, familyNames }: PhotoGalleryProps) {
  const sortedParticipants = [...participants].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {sortedParticipants.map((participant) => (
        <div
          key={participant.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
        >
          <div className="relative w-full pt-[100%] bg-gray-200">
            {participant.photo ? (
              <Image
                src={participant.photo}
                alt={participant.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-gray-400">
                {participant.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-lg text-gray-900 text-center">
              {participant.name}
            </h3>
            {participant.familyId && familyNames[participant.familyId] && (
              <p className="text-sm text-center mt-2">
                <span className="inline-block px-2 py-1 bg-christmas-green/10 text-christmas-green rounded-full">
                  {familyNames[participant.familyId]}
                </span>
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
