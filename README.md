# RetroChat - Real-time Messaging Platform

A Discord/Slack-style messaging platform with retro gaming aesthetics, built with Next.js and Socket.io.

## Features

### Channel Messaging
- Default channels (#general, #electrical, #maintenance, #avionics)
- Unread message indicators
- Channel descriptions on hover
- Real-time message updates

### Message Interface
- Real-time sending/receiving with Socket.io
- Typing indicators with arcade sprite animation
- Message threading for replies
- File/image upload support (10MB limit)
- Code snippet formatting with syntax highlighting
- @mentions with notifications
- Emoji reactions
- Message edit/delete with history

### Direct Messaging
- User search and selection
- Online status indicators (online, away, busy, offline)
- Message read receipts
- Real-time updates

### Moderation Tools (/admin/moderation)
- Message flagging system with review workflow
- User muting/banning with duration
- Word filter configuration (block, warn, replace)
- Channel creation/archiving
- Audit logging

### Retro Styling
- Dark theme with cyberpunk colors
- Pixel art emojis and sprites
- 8-bit notification sounds
- "PLAYER has entered the channel" join messages
- Scanline effects and retro glow animations

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom retro theme
- **Real-time**: Socket.io
- **Database**: SQLite with Prisma ORM
- **Auth**: NextAuth.js with JWT
- **State**: Zustand

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Generate Prisma client and push schema:
```bash
npm run db:generate
npm run db:push
```

4. Seed the database with default data:
```bash
npm run db:seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

### Demo Credentials

- **Admin**: admin@retrochat.dev / password123
- **Moderator**: mod@retrochat.dev / password123
- **User**: player1@retrochat.dev / password123

## Project Structure

```
src/
├── components/
│   └── chat/
│       ├── ChannelList.tsx
│       ├── DirectMessages.tsx
│       ├── JoinMessage.tsx
│       ├── Message.tsx
│       ├── MessageInput.tsx
│       ├── ThreadPanel.tsx
│       ├── TypingIndicator.tsx
│       └── UserList.tsx
├── lib/
│   ├── auth.ts
│   ├── prisma.ts
│   ├── socket.ts
│   └── store.ts
├── pages/
│   ├── admin/
│   │   └── moderation.tsx
│   ├── api/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── channels/
│   │   ├── dm/
│   │   ├── messages/
│   │   ├── users/
│   │   ├── socket.ts
│   │   └── upload.ts
│   ├── _app.tsx
│   ├── _document.tsx
│   ├── community.tsx
│   ├── index.tsx
│   ├── login.tsx
│   └── register.tsx
└── styles/
    └── globals.css
```

## API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Channels
- `GET /api/channels` - List user's channels
- `POST /api/channels` - Create channel (mod+)
- `GET /api/channels/[id]/messages` - Get channel messages

### Users
- `GET /api/users/online` - List all users
- `GET /api/users/search?q=` - Search users

### Direct Messages
- `GET /api/dm/[userId]` - Get DM history

### Admin
- `GET/PUT /api/admin/flags` - Manage flagged messages
- `GET/PUT /api/admin/users` - Manage users
- `DELETE /api/admin/messages` - Bulk delete messages
- `GET/POST/PUT/DELETE /api/admin/word-filters` - Manage filters
- `GET/POST/PUT /api/admin/channels` - Manage channels

## Socket.io Events

### Client to Server
- `auth` - Authenticate user
- `channel:join` / `channel:leave` - Join/leave channel
- `message:send` / `message:edit` / `message:delete` - Message operations
- `message:react` - Add/remove reaction
- `typing:start` / `typing:stop` - Typing indicators
- `dm:send` / `dm:read` - Direct messages
- `user:status` - Update status

### Server to Client
- `message:new` / `message:update` / `message:delete` - Message updates
- `message:reaction` - Reaction updates
- `typing:start` / `typing:stop` - Typing indicators
- `user:online` / `user:offline` / `user:status` - User status
- `channel:join` / `channel:leave` - Channel events
- `dm:new` / `dm:read` - DM updates
- `notification:new` - Notifications

## License

MIT
