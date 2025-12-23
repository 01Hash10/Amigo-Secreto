'use client';

import { useEffect, useState } from 'react';
import { getParticipants, getFamilies, getDrawSession } from '@/lib/storage';
import { Users, UsersRound, Shuffle, BookImage, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [stats, setStats] = useState({
    participants: 0,
    families: 0,
    drawInProgress: false,
    drawComplete: false,
  });

  useEffect(() => {
    const participants = getParticipants();
    const families = getFamilies();
    const session = getDrawSession();

    setStats({
      participants: participants.length,
      families: families.length,
      drawInProgress: session !== null && !session.isComplete,
      drawComplete: session !== null && session.isComplete,
    });
  }, []);

  const features = [
    {
      icon: Users,
      title: 'Participantes',
      description: 'Adicione e gerencie os participantes do sorteio',
      href: '/participantes',
      color: 'bg-blue-500',
      count: stats.participants,
    },
    {
      icon: UsersRound,
      title: 'Famílias',
      description: 'Organize grupos que não podem se sortear',
      href: '/familias',
      color: 'bg-christmas-green',
      count: stats.families,
    },
    {
      icon: Shuffle,
      title: 'Sorteio',
      description: 'Realize o sorteio de amigo secreto',
      href: '/sorteio',
      color: 'bg-christmas-red',
      status: stats.drawComplete ? 'Completo' : stats.drawInProgress ? 'Em andamento' : null,
    },
    {
      icon: BookImage,
      title: 'Livro de Rostos',
      description: 'Veja fotos de todos os participantes',
      href: '/livro-de-rostos',
      color: 'bg-christmas-gold',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Bem-vindo ao Amigo Secreto! 🎁
          </h1>
          <p className="text-lg text-gray-600">
            Organize sorteios de forma inteligente com suporte a grupos familiares
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow group"
              >
                <div className="flex items-start gap-4">
                  <div className={`${feature.color} p-3 rounded-lg text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xl font-semibold text-gray-900">
                        {feature.title}
                      </h2>
                      {feature.count !== undefined && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                          {feature.count}
                        </span>
                      )}
                      {feature.status && (
                        <span className="px-2 py-1 bg-christmas-green/10 text-christmas-green text-sm rounded-full">
                          {feature.status}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-3">{feature.description}</p>
                    <div className="flex items-center text-blue-600 group-hover:text-blue-700">
                      <span className="text-sm font-medium">Acessar</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Como funciona</h2>
          <ol className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-christmas-red text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </span>
              <span>Adicione os participantes com nome e foto (opcional)</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-christmas-green text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </span>
              <span>Crie famílias para que membros do mesmo grupo não se sorteiem</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-christmas-gold text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </span>
              <span>Cada pessoa realiza seu próprio sorteio de forma individual e privada</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </span>
              <span>Use o Livro de Rostos para conhecer todos os participantes</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
