# Arcade LMS

A Learning Management System with retro arcade styling, built with Next.js, NextAuth.js, and Prisma.

## Features

- **Authentication**: Email/password login with JWT strategy
- **User Management**: Registration with email validation and password strength requirements
- **Password Reset**: Email-based password reset flow using Resend
- **Role-Based Access**: User and admin roles with protected routes
- **Retro Arcade UI**: Dark theme with neon cyan/magenta colors, arcade-style fonts, and pixel-perfect animations

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Authentication**: NextAuth.js v5
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS
- **Email**: Resend
- **Fonts**: Press Start 2P (headings), Inter (body)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Required environment variables:
- `DATABASE_URL` - Database connection string (default: SQLite file)
- `AUTH_SECRET` - Secret for NextAuth (generate with `openssl rand -base64 32`)
- `AUTH_URL` - Your app URL (default: http://localhost:3000)
- `RESEND_API_KEY` - Your Resend API key for password reset emails
- `EMAIL_FROM` - Sender email address

### 3. Initialize Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Create Admin User (Optional)

Use Prisma Studio to manually create an admin user:

```bash
npx prisma studio
```

Or create one programmatically by setting `role: "admin"` when creating a user.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── actions/          # Server actions for auth
├── app/
│   ├── (auth)/       # Public auth pages (login, register, etc.)
│   ├── (protected)/  # Protected pages (dashboard, admin)
│   └── api/          # API routes
├── components/       # Shared components
├── lib/              # Utilities (db, email, validations)
└── types/            # TypeScript type definitions
```

## Routes

### Public Routes
- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/forgot-password` - Password reset request
- `/reset-password` - Password reset form

### Protected Routes
- `/dashboard` - User dashboard
- `/admin` - Admin panel (admin role only)
- `/admin/users` - User management (admin role only)

## Styling

The app uses a retro arcade aesthetic with:
- Dark background (#050508, #0a0a0f)
- Neon cyan (#00ffff) for primary elements
- Neon magenta (#ff00ff) for accents
- Neon yellow (#ffff00) for highlights
- Pixel-perfect borders and glowing effects
- Scanline overlay for CRT effect
- Arcade-style animations on hover/focus

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## License

MIT
