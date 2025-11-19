import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  return (
    <SessionProvider session={session}>
      <Component {...pageProps} />
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'toast-retro',
          duration: 4000,
          style: {
            background: '#161b22',
            color: '#c9d1d9',
            border: '2px solid #30363d',
          },
          success: {
            iconTheme: {
              primary: '#3fb950',
              secondary: '#161b22',
            },
          },
          error: {
            iconTheme: {
              primary: '#f85149',
              secondary: '#161b22',
            },
          },
        }}
      />
    </SessionProvider>
  );
}
