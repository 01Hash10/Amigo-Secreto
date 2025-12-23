'use client';

import { Participant } from '@/lib/types';
import { Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';

interface ParticipantCardProps {
  participant: Participant;
  familyName?: string;
  onEdit: (participant: Participant) => void;
  onDelete: (id: string) => void;
}

export default function ParticipantCard({
  participant,
  familyName,
  onEdit,
  onDelete,
}: ParticipantCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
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

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-gray-900 truncate">
            {participant.name}
          </h3>
          {familyName && (
            <span className="inline-block mt-1 px-2 py-1 bg-christmas-green/10 text-christmas-green text-xs rounded-full">
              {familyName}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(participant)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            aria-label="Editar"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(participant.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Excluir"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
