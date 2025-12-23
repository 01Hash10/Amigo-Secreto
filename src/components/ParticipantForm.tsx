'use client';

import { Participant } from '@/lib/types';
import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { X, Upload } from 'lucide-react';
import Image from 'next/image';

interface ParticipantFormProps {
  participant?: Participant;
  onSave: (participant: Omit<Participant, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

export default function ParticipantForm({
  participant,
  onSave,
  onCancel,
}: ParticipantFormProps) {
  const [name, setName] = useState(participant?.name || '');
  const [photo, setPhoto] = useState(participant?.photo || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setPhoto(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      photo: photo || undefined,
      familyId: participant?.familyId,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {participant ? 'Editar Participante' : 'Novo Participante'}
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
              Nome *
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-christmas-green focus:border-transparent"
              placeholder="Digite o nome"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foto (opcional)
            </label>
            <div className="flex items-center gap-4">
              {photo && (
                <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                  <Image
                    src={photo}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-christmas-green transition-colors flex items-center justify-center gap-2 text-gray-600"
                >
                  <Upload className="w-5 h-5" />
                  {photo ? 'Alterar Foto' : 'Adicionar Foto'}
                </button>
                {photo && (
                  <button
                    type="button"
                    onClick={() => setPhoto('')}
                    className="mt-2 text-sm text-red-600 hover:text-red-700"
                  >
                    Remover Foto
                  </button>
                )}
              </div>
            </div>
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
