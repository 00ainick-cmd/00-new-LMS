import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import Head from 'next/head';

export default function Home() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === 'loading') return;

    if (session) {
      router.push('/community');
    } else {
      router.push('/login');
    }
  }, [session, status, router]);

  return (
    <>
      <Head>
        <title>RetroChat | Real-time Messaging Platform</title>
        <meta name="description" content="A retro-themed real-time messaging platform" />
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-retro-darker">
        <div className="text-center">
          <h1 className="font-pixel text-3xl text-retro-accent mb-4 animate-pulse">
            RETROCHAT
          </h1>
          <div className="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="text-retro-text-secondary mt-4">Loading...</p>
        </div>
      </div>
    </>
  );
}
