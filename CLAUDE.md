# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Amigo Secreto** is a web application for organizing Secret Santa draws with intelligent family grouping and a photo directory of participants. The app prevents family members from drawing each other and includes a "face book" feature for participants to get to know each other.

Built with:
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- LocalStorage for persistence
- Base64 encoding for images

## Development Commands

```bash
# Install dependencies
npm install

# Development server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Run production server
npm start
```

## Core Architecture

### Data Model

The application uses three main data structures stored in LocalStorage:

**Participant** - Represents each person in the draw:
- Stores name, optional photo (Base64), and optional familyId
- Photos are Base64-encoded to avoid external storage dependencies

**Family** - Groups participants to prevent them from drawing each other:
- Contains family name and array of member IDs
- One participant can only belong to one family
- Deleting a family doesn't delete participants

**DrawSession** - Manages the entire draw process:
- Tracks all individual draws in the session
- Maintains `completedParticipantIds` array of people who have ALREADY BEEN DRAWN (not who have drawn)
- Each participant performs their own individual draw
- Session is marked complete when all participants have drawn

### Critical Draw Logic

The draw algorithm is in `src/lib/draw.ts` and must enforce these rules:

1. **Cannot draw themselves** - Participant must draw someone else
2. **Cannot draw family members** - Family restrictions are enforced
3. **Cannot draw someone already drawn** - Each person can only be drawn once per session
4. **Self-draw retry** - If someone draws themselves, they can draw again immediately
5. **Individual privacy** - Each participant only sees who they drew

The draw flow:
1. Participant selects their name from available list
2. System randomly selects from valid options (not self, not family, not already drawn)
3. If invalid (e.g., drew themselves), show "Draw Again" button
4. On valid draw confirmation, add drawn person's ID to `completedParticipantIds`
5. Next participant continues until all have drawn

### Storage Layer

LocalStorage keys used (`src/lib/storage.ts`):
- `amigo-secreto-participants` - Array of Participant objects
- `amigo-secreto-families` - Array of Family objects
- `amigo-secreto-draw-session` - Current DrawSession object

All storage functions use try/catch and check `typeof window !== 'undefined'` for SSR compatibility.

### File Structure

```
src/
├── app/
│   ├── page.tsx                    # Home: overview and quick links
│   ├── participantes/page.tsx      # Participant CRUD
│   ├── familias/page.tsx           # Family management
│   ├── sorteio/page.tsx            # Draw execution (most complex)
│   └── livro-de-rostos/page.tsx    # Photo gallery
├── components/
│   ├── Header.tsx                  # Navigation bar
│   ├── ParticipantCard.tsx         # Display participant info
│   ├── ParticipantForm.tsx         # Add/edit participant
│   ├── FamilyCard.tsx              # Display family group
│   ├── FamilyForm.tsx              # Add/edit family
│   └── DrawCard.tsx                # Show draw result with animation
└── lib/
    ├── types.ts                    # TypeScript interfaces
    ├── storage.ts                  # LocalStorage operations
    └── draw.ts                     # Draw algorithm
```

## Implementation Notes

### Image Handling
- Images are converted to Base64 in `ParticipantForm`
- Consider resizing large images using canvas to avoid LocalStorage limits
- Provide fallback placeholder avatar for participants without photos

### Draw Page States
The `/sorteio` page manages multiple states:
- `idle` - No active session, show "Start New Draw" button
- `selecting` - Participant choosing their name from list
- `drawing` - Animation while performing random selection
- `result` - Displaying who they drew
- `complete` - All participants have drawn

### Preventing Common Issues

**Hydration Errors**: Use `useEffect` to load LocalStorage data only on client side

**Last Participant Edge Case**: Validate that final participant has valid draw options before starting session

**LocalStorage Limits**: Base64 images can fill storage quickly - compress or limit upload size

**Session Integrity**: Draw session persists across page refreshes - maintain state consistency

### Business Rules

**Families:**
- Minimum requirement: family name
- Members can be added/removed freely
- Removing participant from family doesn't delete the participant

**Participants:**
- Name is required, photo optional
- Deleting participant removes them from families and invalidates related draws

**Draw:**
- Each participant can only be drawn once per session
- Draw is individual and private - no one sees others' results
- System prevents impossible scenarios (e.g., last person with no valid options)

## Styling

The app uses a festive theme with Tailwind CSS:
- Christmas colors: Red (#DC2626), Green (#16A34A), Gold (#CA8A04)
- Mobile-first responsive design
- Smooth animations for draw reveal
- Breakpoints: sm (640px), md (768px), lg (1024px)
