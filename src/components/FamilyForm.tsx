'use client';

import { Family, Participant } from '@/lib/types';
import { useState, FormEvent } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';

interface FamilyFormProps {
  family?: Family;
  availableParticipants: Participant[];
  onSave: (family: Omit<Family, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

export default function FamilyForm({
  family,
  availableParticipants,
  onSave,
  onCancel,
}: FamilyFormProps) {
  const [name, setName] = useState(family?.name || '');
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>(
    family?.memberIds || []
  );

  const toggleMember = (participantId: string) => {
    setSelectedMemberIds((prev) =>
      prev.includes(participantId)
        ? prev.filter((id) => id !== participantId)
        : [...prev, participantId]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      memberIds: selectedMemberIds,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 my-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {family ? 'Editar Família' : 'Nova Família'}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nome da Família *
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-christmas-green focus:border-transparent"
              placeholder="Ex: Família Silva"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Membros da Família
            </label>
            {availableParticipants.length > 0 ? (
              <div className="space-y-2 max-h-64 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {availableParticipants.map((participant) => (
                  <label
                    key={participant.id}
                    className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedMemberIds.includes(participant.id)}
                      onChange={() => toggleMember(participant.id)}
                      className="w-4 h-4 text-christmas-green focus:ring-christmas-green"
                    />
                    <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                      {participant.photo ? (
                        <Image
                          src={participant.photo}
                          alt={participant.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-sm font-bold text-gray-400">
                          {participant.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="text-gray-900">{participant.name}</span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic py-4 text-center border border-gray-200 rounded-lg">
                Nenhum participante disponível. Adicione participantes primeiro.
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-christmas-green text-white rounded-lg hover:bg-christmas-green/90 transition-colors"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
