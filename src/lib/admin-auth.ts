import { NextRequest, NextResponse } from 'next/server';
import { prisma } from './prisma';

// Admin authentication helper for API routes
// In production, this would integrate with NextAuth or similar

export async function requireAdmin(request: NextRequest) {
  // Get user ID from header (set by auth middleware in production)
  const userId = request.headers.get('x-user-id');

  // For development, also check query param
  const { searchParams } = new URL(request.url);
  const devUserId = searchParams.get('userId');

  const effectiveUserId = userId || devUserId;

  if (!effectiveUserId) {
    return {
      authorized: false,
      error: NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      ),
      user: null
    };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: effectiveUserId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true
      }
    });

    if (!user) {
      return {
        authorized: false,
        error: NextResponse.json(
          { success: false, error: 'User not found' },
          { status: 404 }
        ),
        user: null
      };
    }

    if (user.role !== 'ADMIN') {
      return {
        authorized: false,
        error: NextResponse.json(
          { success: false, error: 'Admin access required' },
          { status: 403 }
        ),
        user: null
      };
    }

    return {
      authorized: true,
      error: null,
      user
    };
  } catch (error) {
    return {
      authorized: false,
      error: NextResponse.json(
        { success: false, error: 'Authentication error' },
        { status: 500 }
      ),
      user: null
    };
  }
}

export type AdminUser = {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: string;
};
