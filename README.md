# Retro LMS - Mobile-Optimized PWA

A retro-styled Learning Management System built as a Progressive Web App with mobile-first design.

## Features

### PWA Capabilities
- **Offline Support**: Download modules for offline learning
- **Install Prompt**: Add to home screen on mobile devices
- **Background Sync**: Progress syncs when back online
- **Push Notifications**: Stay updated with learning reminders

### Mobile Optimizations
- **Touch-Optimized Navigation**: Bottom navigation bar and swipe gestures
- **Responsive Design**: Cards-based layout on mobile, tables on desktop
- **60fps Animations**: Optimized Framer Motion animations
- **Reduced Data Mode**: Lower quality assets for data saving

### Core Features
- **Modules**: Swipeable module cards with offline download
- **Assessments**: Touch-friendly quiz interface with progress tracking
- **Badges**: Achievement gallery with unlock animations
- **Simulators**: Interactive learning exercises
- **Chat**: Simplified mobile chat interface
- **Progress Tracking**: Visual progress indicators and skill levels

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast builds and code splitting
- **Framer Motion** for animations
- **React Router** for navigation
- **IndexedDB (idb)** for offline storage
- **Vite PWA Plugin** for service worker

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Layout/          # Navigation, sidebar, bottom nav
│   ├── PWA/             # Install prompt, offline banner
│   └── LoadingScreen/   # Loading indicator
├── contexts/
│   ├── DataModeContext  # Normal/reduced data mode
│   └── OfflineContext   # Online/offline status
├── hooks/
│   ├── useSwipe         # Touch swipe gestures
│   └── useLazyImage     # Lazy loading images
├── pages/
│   ├── Dashboard/       # Home overview
│   ├── Modules/         # Learning modules
│   ├── Assessments/     # Quizzes and tests
│   ├── Badges/          # Achievement gallery
│   ├── Simulators/      # Interactive exercises
│   ├── Chat/            # Support chat
│   ├── Progress/        # Stats and tracking
│   ├── Settings/        # App configuration
│   └── Downloads/       # Offline content management
├── utils/
│   ├── pwa.ts           # PWA utilities
│   └── db.ts            # IndexedDB operations
└── styles/
    └── global.css       # CSS variables and base styles
```

## Mobile-First Design

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Touch Targets
All interactive elements have minimum 44x44px touch targets for accessibility.

### Gestures
- Swipe left/right to navigate modules
- Swipe to close sidebar
- Pull to refresh (where applicable)

## Performance

### Code Splitting
Routes are lazy-loaded for faster initial load.

### Image Optimization
- Lazy loading with Intersection Observer
- Reduced quality in data-saving mode
- Placeholder during load

### Animation Performance
- GPU-accelerated transforms
- Reduced motion support
- Simplified animations on mobile

## PWA Features

### Service Worker
- Precaches app shell
- Runtime caching for API responses
- Offline fallback page

### Background Sync
Progress and chat messages sync when connection is restored.

### Install Prompt
Custom install prompt appears after user engagement.

## License

MIT
