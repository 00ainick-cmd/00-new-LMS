# Retro Learning Arcade - LMS with Notification System

A Next.js Learning Management System with a retro arcade theme, featuring a comprehensive notification system with email integration using Resend.

## Features

### Notification Center
- Bell icon in header with unread count
- Real-time notification updates
- Support for multiple notification types:
  - Badge earned
  - Assessment results
  - Course updates
  - Community mentions
  - Admin announcements
- Mark as read functionality
- Click to navigate to relevant content

### Email Notification System
Uses Resend for email delivery with retro arcade-styled templates:
- Welcome email with ASCII art header
- Weekly progress reports with stats
- Badge earned celebrations
- Password reset emails
- Course completion certificates

All emails feature:
- Pixel borders and neon colors
- 8-bit style icons
- Press Start 2P font
- Achievement graphics

### Notification Preferences (/settings/notifications)
- Email frequency: Immediate, Daily Digest, Weekly, None
- Toggle individual notification types
- Quiet hours with timezone support
- SMS notifications (Phase 2 prepared)

### Admin Broadcast System (/admin/broadcast)
- Compose announcements with rich text
- Target specific user groups (All, Students, Instructors, Admins)
- Schedule messages for future delivery
- Track open/click rates
- Broadcast history with analytics

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Email**: Resend
- **Styling**: Tailwind CSS with custom retro theme
- **UI Components**: Radix UI primitives

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

   Configure:
   - `DATABASE_URL` - PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Random secret for NextAuth
   - `RESEND_API_KEY` - Your Resend API key
   - `EMAIL_FROM` - Sender email address

4. Set up the database:
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── notifications/
│   │   └── admin/
│   ├── admin/broadcast/
│   ├── settings/notifications/
│   └── ...
├── components/
│   ├── notifications/
│   │   └── notification-center.tsx
│   ├── ui/
│   └── header.tsx
├── lib/
│   ├── email-templates/
│   ├── services/
│   │   ├── email-service.ts
│   │   └── notification-service.ts
│   ├── auth.ts
│   ├── prisma.ts
│   └── resend.ts
└── prisma/
    └── schema.prisma
```

## API Routes

### Notifications
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications/[id]/read` - Mark as read
- `POST /api/notifications/read-all` - Mark all as read
- `GET /api/notifications/preferences` - Get preferences
- `PUT /api/notifications/preferences` - Update preferences

### Admin Broadcast
- `GET /api/admin/broadcast` - List broadcasts
- `POST /api/admin/broadcast` - Create/send broadcast
- `DELETE /api/admin/broadcast/[id]` - Delete broadcast

## Email Templates

All email templates use the retro arcade theme with:
- ASCII art headers
- Neon color scheme (cyan, pink, green, yellow)
- Pixel-style borders
- Press Start 2P font
- 8-bit icons and graphics

Templates available:
- `welcome.ts` - New user welcome
- `badge-earned.ts` - Achievement unlocked
- `weekly-progress.ts` - Progress report
- `password-reset.ts` - Password reset
- `course-completion.ts` - Course certificate

## License

MIT
