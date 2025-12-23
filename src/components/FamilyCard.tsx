'use client';

import { Family, Participant } from '@/lib/types';
import { Edit, Trash2, Users } from 'lucide-react';
import Image from 'next/image';

interface FamilyCardProps {
  family: Family;
  participants: Participant[];
  onEdit: (family: Family) => void;
  onDelete: (id: string) => void;
}

export default function FamilyCard({
  family,
  participants,
  onEdit,
  onDelete,
}: FamilyCardProps) {
  const members = participants.filter(p => family.memberIds.includes(p.id));

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-christmas-green" />
          <h3 className="font-semibold text-lg text-gray-900">{family.name}</h3>
          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
            {members.length} {members.length === 1 ? 'membro' : 'membros'}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(family)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            aria-label="Editar"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(family.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Excluir"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {members.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full"
            >
              <div className="relative w-6 h-6 rounded-full overflow-hidden bg-gray-200">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-bold text-gray-400">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <span className="text-sm text-gray-700">{member.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500 italic">Nenhum membro nesta família</p>
      )}
    </div>
  );
}
