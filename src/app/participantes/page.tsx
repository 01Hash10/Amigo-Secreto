'use client';

import { useEffect, useState } from 'react';
import { Participant, Family } from '@/lib/types';
import { getParticipants, saveParticipants, getFamilies, saveFamilies } from '@/lib/storage';
import ParticipantCard from '@/components/ParticipantCard';
import ParticipantForm from '@/components/ParticipantForm';
import { Plus, Search } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function ParticipantsPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingParticipant, setEditingParticipant] = useState<Participant | undefined>();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    setParticipants(getParticipants());
    setFamilies(getFamilies());
  }, []);

  const handleSave = (data: Omit<Participant, 'id' | 'createdAt'>) => {
    let updatedParticipants: Participant[];

    if (editingParticipant) {
      updatedParticipants = participants.map((p) =>
        p.id === editingParticipant.id
          ? { ...editingParticipant, ...data }
          : p
      );
    } else {
      const newParticipant: Participant = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      };
      updatedParticipants = [...participants, newParticipant];
    }

    setParticipants(updatedParticipants);
    saveParticipants(updatedParticipants);
    setShowForm(false);
    setEditingParticipant(undefined);
  };

  const handleEdit = (participant: Participant) => {
    setEditingParticipant(participant);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setShowDeleteConfirm(id);
  };

  const confirmDelete = () => {
    if (!showDeleteConfirm) return;

    const updatedParticipants = participants.filter((p) => p.id !== showDeleteConfirm);
    setParticipants(updatedParticipants);
    saveParticipants(updatedParticipants);

    // Remove from families
    const updatedFamilies = families.map((family) => ({
      ...family,
      memberIds: family.memberIds.filter((id) => id !== showDeleteConfirm),
    }));
    setFamilies(updatedFamilies);
    saveFamilies(updatedFamilies);

    setShowDeleteConfirm(null);
  };

  const handleAddNew = () => {
    setEditingParticipant(undefined);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingParticipant(undefined);
  };

  const filteredParticipants = participants.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getFamilyName = (familyId?: string) => {
    if (!familyId) return undefined;
    return families.find((f) => f.id === familyId)?.name;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Participantes</h1>
          <p className="text-gray-600">
            Gerencie os participantes do amigo secreto
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar por nome..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-christmas-green focus:border-transparent"
            />
          </div>
          <button
            onClick={handleAddNew}
            className="px-6 py-2 bg-christmas-green text-white rounded-lg hover:bg-christmas-green/90 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Adicionar Participante
          </button>
        </div>

        {filteredParticipants.length > 0 ? (
          <div className="space-y-4">
            {filteredParticipants.map((participant) => (
              <ParticipantCard
                key={participant.id}
                participant={participant}
                familyName={getFamilyName(participant.familyId)}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 mb-4">
              {searchTerm
                ? 'Nenhum participante encontrado'
                : 'Nenhum participante cadastrado ainda'}
            </p>
            {!searchTerm && (
              <button
                onClick={handleAddNew}
                className="px-6 py-2 bg-christmas-green text-white rounded-lg hover:bg-christmas-green/90 transition-colors inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar Primeiro Participante
              </button>
            )}
          </div>
        )}

        {showForm && (
          <ParticipantForm
            participant={editingParticipant}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}

        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Confirmar Exclusão
              </h2>
              <p className="text-gray-600 mb-6">
                Tem certeza que deseja excluir este participante? Esta ação não pode ser desfeita.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
