import Link from 'next/link'

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h1 style={{
        fontSize: '2rem',
        marginBottom: '2rem',
        textShadow: '0 0 10px #00ff00, 0 0 20px #00ff00'
      }}>
        AVIATION LMS
      </h1>

      <p style={{
        fontSize: '0.75rem',
        marginBottom: '3rem',
        color: '#ff00ff'
      }}>
        INTERACTIVE TRAINING SIMULATORS
      </p>

      <Link href="/simulators">
        <button className="arcade-button" style={{
          fontSize: '1rem',
          padding: '20px 40px'
        }}>
          INSERT COIN
        </button>
      </Link>

      <p style={{
        fontSize: '0.5rem',
        marginTop: '2rem',
        opacity: 0.7
      }}>
        PRESS START TO CONTINUE
      </p>
    </main>
  )
}
