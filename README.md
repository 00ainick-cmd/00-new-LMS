# CAET Learning Hub - Badge & Achievement System

A comprehensive badge and points system for Learning Management Systems with an arcade/pixel art theme.

## Features

### Badge Showcase (/badges)
- Grid display of all available badges
- Grayed-out badges if not earned
- CAET category organization (Communication, Analysis, Execution, Technical)
- Progress bars for each category
- Total points counter with rank/level system
- Rarity indicators (Common, Rare, Epic, Legendary)
- Filtering by category and rarity

### Badge Notification System
- Animated popup when badge is earned
- Pixel art explosion particle effects
- 8-bit fanfare sound (Web Audio API)
- Immediate profile update
- Activity feed posting

### Leaderboard (/leaderboard)
- Global rankings
- Company rankings (for repair stations)
- Weekly/Monthly/All-time filters
- Arcade high-score table styling
- User stats display

### Profile Customization (/profile)
- Display name editor
- Avatar selector (25+ pixel art options)
- Badge showcase selection (pick 5 featured)
- Title selection based on achievements
- Detailed stats display

### Special Badges
- **Night Owl** - Learning after midnight
- **Weekend Warrior** - Weekend learning streaks
- **Speed Runner** - Fast completion times
- **Perfect Score** - 100% on assessments
- **Perfectionist** - 100% on 10 assessments
- And 25+ more badges!

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand with persistence
- **Audio**: Web Audio API

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── badges/page.tsx      # Badge showcase
│   ├── leaderboard/page.tsx # Leaderboard
│   ├── profile/page.tsx     # Profile customization
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── Navigation.tsx       # Nav bar
│   └── BadgeNotification.tsx # Badge popup
├── data/
│   ├── badges.ts            # Badge definitions
│   └── avatars.ts           # Avatar & title options
├── store/
│   └── useStore.ts          # Zustand store
└── types/
    └── index.ts             # TypeScript types
```

## CAET Categories

- **C**ommunication - Client interactions and documentation
- **A**nalysis - Diagnostics and problem-solving
- **E**xecution - Repairs and efficiency
- **T**echnical - Advanced technical knowledge

## Level System

1. Apprentice (0-99 pts)
2. Technician (100-249 pts)
3. Specialist (250-499 pts)
4. Expert (500-999 pts)
5. Master (1000-1999 pts)
6. Grandmaster (2000-4999 pts)
7. Legend (5000+ pts)
