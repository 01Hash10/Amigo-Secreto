export interface Participant {
  id: string;
  name: string;
  photo?: string; // Base64 encoded image
  familyId?: string;
  createdAt: string;
}

export interface Family {
  id: string;
  name: string;
  memberIds: string[];
  createdAt: string;
}

export interface Draw {
  id: string;
  participantId: string; // Who performed the draw
  drawnParticipantId: string; // Who was drawn
  timestamp: string;
}

export interface DrawSession {
  id: string;
  draws: Draw[];
  completedParticipantIds: string[]; // IDs of participants who have been drawn (not who have drawn)
  createdAt: string;
  isComplete: boolean;
}
