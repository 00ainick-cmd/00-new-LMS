'use client';

import React, { ReactNode } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { SoundProvider } from '@/contexts/SoundContext';
import { SidebarProvider } from '@/contexts/SidebarContext';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      <SoundProvider>
        <SidebarProvider>{children}</SidebarProvider>
      </SoundProvider>
    </AuthProvider>
  );
}
