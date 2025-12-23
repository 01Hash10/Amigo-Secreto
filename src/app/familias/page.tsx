'use client';

import { useEffect, useState } from 'react';
import { Family, Participant } from '@/lib/types';
import { getFamilies, saveFamilies, getParticipants, saveParticipants } from '@/lib/storage';
import FamilyCard from '@/components/FamilyCard';
import FamilyForm from '@/components/FamilyForm';
import { Plus, AlertCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function FamiliesPage() {
  const [families, setFamilies] = useState<Family[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingFamily, setEditingFamily] = useState<Family | undefined>();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    setFamilies(getFamilies());
    setParticipants(getParticipants());
  }, []);

  const handleSave = (data: Omit<Family, 'id' | 'createdAt'>) => {
    let updatedFamilies: Family[];
    let updatedParticipants = [...participants];

    if (editingFamily) {
      updatedFamilies = families.map((f) =>
        f.id === editingFamily.id
          ? { ...editingFamily, ...data }
          : f
      );

      // Update participants' familyId
      updatedParticipants = participants.map((p) => {
        // Remove from old family
        if (p.familyId === editingFamily.id && !data.memberIds.includes(p.id)) {
          return { ...p, familyId: undefined };
        }
        // Add to new family
        if (data.memberIds.includes(p.id)) {
          return { ...p, familyId: editingFamily.id };
        }
        return p;
      });
    } else {
      const newFamily: Family = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      };
      updatedFamilies = [...families, newFamily];

      // Update participants' familyId
      updatedParticipants = participants.map((p) =>
        data.memberIds.includes(p.id) ? { ...p, familyId: newFamily.id } : p
      );
    }

    setFamilies(updatedFamilies);
    saveFamilies(updatedFamilies);
    setParticipants(updatedParticipants);
    saveParticipants(updatedParticipants);
    setShowForm(false);
    setEditingFamily(undefined);
  };

  const handleEdit = (family: Family) => {
    setEditingFamily(family);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setShowDeleteConfirm(id);
  };

  const confirmDelete = () => {
    if (!showDeleteConfirm) return;

    const familyToDelete = families.find((f) => f.id === showDeleteConfirm);
    const updatedFamilies = families.filter((f) => f.id !== showDeleteConfirm);
    setFamilies(updatedFamilies);
    saveFamilies(updatedFamilies);

    // Remove familyId from participants
    if (familyToDelete) {
      const updatedParticipants = participants.map((p) =>
        p.familyId === showDeleteConfirm ? { ...p, familyId: undefined } : p
      );
      setParticipants(updatedParticipants);
      saveParticipants(updatedParticipants);
    }

    setShowDeleteConfirm(null);
  };

  const handleAddNew = () => {
    setEditingFamily(undefined);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingFamily(undefined);
  };

  const getAvailableParticipants = () => {
    if (editingFamily) {
      // When editing, show current members and participants without a family
      return participants.filter(
        (p) => !p.familyId || p.familyId === editingFamily.id
      );
    }
    // When creating new, show only participants without a family
    return participants.filter((p) => !p.familyId);
  };

  const participantsWithoutFamily = participants.filter((p) => !p.familyId);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Famílias</h1>
          <p className="text-gray-600">
            Organize grupos que não podem se sortear entre si
          </p>
        </div>

        {participants.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-yellow-800 font-medium">
                Nenhum participante cadastrado
              </p>
              <p className="text-yellow-700 text-sm mt-1">
                Adicione participantes primeiro antes de criar famílias.
              </p>
            </div>
          </div>
        )}

        <div className="mb-6">
          <button
            onClick={handleAddNew}
            disabled={participants.length === 0}
            className="px-6 py-2 bg-christmas-green text-white rounded-lg hover:bg-christmas-green/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5" />
            Adicionar Família
          </button>
        </div>

        {families.length > 0 ? (
          <div className="space-y-4 mb-8">
            {families.map((family) => (
              <FamilyCard
                key={family.id}
                family={family}
                participants={participants}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow mb-8">
            <p className="text-gray-500 mb-4">Nenhuma família cadastrada ainda</p>
            {participants.length > 0 && (
              <button
                onClick={handleAddNew}
                className="px-6 py-2 bg-christmas-green text-white rounded-lg hover:bg-christmas-green/90 transition-colors inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar Primeira Família
              </button>
            )}
          </div>
        )}

        {participantsWithoutFamily.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">
              Participantes sem Família ({participantsWithoutFamily.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {participantsWithoutFamily.map((p) => (
                <span
                  key={p.id}
                  className="px-3 py-1 bg-white text-blue-900 rounded-full text-sm"
                >
                  {p.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {showForm && (
          <FamilyForm
            family={editingFamily}
            availableParticipants={getAvailableParticipants()}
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
                Tem certeza que deseja excluir esta família? Os participantes não serão excluídos.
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
