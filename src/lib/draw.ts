import { Participant, Family, DrawSession, Draw } from './types';
import { v4 as uuidv4 } from 'uuid';

interface DrawResult {
  success: boolean;
  drawnParticipant?: Participant;
  error?: string;
}

/**
 * Get list of participants that can be validly drawn by the current participant
 */
export function getValidDrawOptions(
  currentParticipantId: string,
  participants: Participant[],
  families: Family[],
  completedIds: string[]
): Participant[] {
  const currentParticipant = participants.find(p => p.id === currentParticipantId);
  if (!currentParticipant) return [];

  const currentFamilyId = currentParticipant.familyId;

  return participants.filter(p => {
    // Cannot draw themselves
    if (p.id === currentParticipantId) return false;

    // Cannot draw someone who has already been drawn
    if (completedIds.includes(p.id)) return false;

    // Cannot draw someone from the same family
    if (currentFamilyId && p.familyId === currentFamilyId) return false;

    return true;
  });
}

/**
 * Perform a random draw for the current participant
 */
export function performDraw(
  currentParticipantId: string,
  session: DrawSession,
  participants: Participant[],
  families: Family[]
): DrawResult {
  const validOptions = getValidDrawOptions(
    currentParticipantId,
    participants,
    families,
    session.completedParticipantIds
  );

  if (validOptions.length === 0) {
    return {
      success: false,
      error: 'Não há opções válidas de sorteio disponíveis. Tente reiniciar o sorteio.',
    };
  }

  // Randomly select one of the valid options
  const randomIndex = Math.floor(Math.random() * validOptions.length);
  const drawnParticipant = validOptions[randomIndex];

  return {
    success: true,
    drawnParticipant,
  };
}

/**
 * Confirm a draw and update the session
 */
export function confirmDraw(
  currentParticipantId: string,
  drawnParticipantId: string,
  session: DrawSession
): DrawSession {
  const newDraw: Draw = {
    id: uuidv4(),
    participantId: currentParticipantId,
    drawnParticipantId,
    timestamp: new Date().toISOString(),
  };

  const updatedSession: DrawSession = {
    ...session,
    draws: [...session.draws, newDraw],
    completedParticipantIds: [...session.completedParticipantIds, drawnParticipantId],
  };

  return updatedSession;
}

/**
 * Check if all participants have completed their draws
 */
export function isDrawComplete(session: DrawSession, totalParticipants: number): boolean {
  return session.draws.length >= totalParticipants;
}

/**
 * Get participants who haven't drawn yet
 */
export function getRemainingParticipants(
  participants: Participant[],
  session: DrawSession
): Participant[] {
  const participantIdsWhoDrew = session.draws.map(d => d.participantId);
  return participants.filter(p => !participantIdsWhoDrew.includes(p.id));
}
