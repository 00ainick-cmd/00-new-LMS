'use client';

import { useParams, useRouter } from 'next/navigation';
import { getSimulatorById } from '@/data/simulators';
import SimulatorWrapper from '@/components/SimulatorWrapper';

export default function SimulatorPlayPage() {
  const params = useParams();
  const router = useRouter();
  const simulatorId = params.id as string;

  const config = getSimulatorById(simulatorId);

  if (!config) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
      }}>
        <div style={{
          fontSize: '2rem',
          color: '#ff0000',
          marginBottom: '1rem',
          textShadow: '0 0 10px #ff0000',
        }}>
          ERROR
        </div>
        <div style={{
          fontSize: '0.75rem',
          marginBottom: '2rem',
        }}>
          SIMULATOR NOT FOUND
        </div>
        <button
          className="arcade-button"
          onClick={() => router.push('/simulators')}
        >
          RETURN TO ARCADE
        </button>
      </div>
    );
  }

  return (
    <SimulatorWrapper
      config={config}
      onExit={() => router.push('/simulators')}
    />
  );
}
