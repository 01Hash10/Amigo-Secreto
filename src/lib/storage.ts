import { Participant, Family, DrawSession } from './types';

const STORAGE_KEYS = {
  PARTICIPANTS: 'amigo-secreto-participants',
  FAMILIES: 'amigo-secreto-families',
  DRAW_SESSION: 'amigo-secreto-draw-session',
};

// Helper to check if we're in browser
const isBrowser = typeof window !== 'undefined';

// Participants
export function getParticipants(): Participant[] {
  if (!isBrowser) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PARTICIPANTS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading participants:', error);
    return [];
  }
}

export function saveParticipants(participants: Participant[]): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.PARTICIPANTS, JSON.stringify(participants));
  } catch (error) {
    console.error('Error saving participants:', error);
  }
}

// Families
export function getFamilies(): Family[] {
  if (!isBrowser) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FAMILIES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading families:', error);
    return [];
  }
}

export function saveFamilies(families: Family[]): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.FAMILIES, JSON.stringify(families));
  } catch (error) {
    console.error('Error saving families:', error);
  }
}

// Draw Session
export function getDrawSession(): DrawSession | null {
  if (!isBrowser) return null;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DRAW_SESSION);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading draw session:', error);
    return null;
  }
}

export function saveDrawSession(session: DrawSession): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.DRAW_SESSION, JSON.stringify(session));
  } catch (error) {
    console.error('Error saving draw session:', error);
  }
}

export function clearDrawSession(): void {
  if (!isBrowser) return;
  try {
    localStorage.removeItem(STORAGE_KEYS.DRAW_SESSION);
  } catch (error) {
    console.error('Error clearing draw session:', error);
  }
}
