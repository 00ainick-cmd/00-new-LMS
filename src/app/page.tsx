import Link from 'next/link'
import { RetroHeader } from '@/components/RetroHeader'

export default function Home() {
  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative overflow-hidden">
        {/* Scanline effect */}
        <div className="scanline"></div>

        {/* Hero section */}
        <section className="relative py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-pixel text-4xl md:text-6xl mb-6">
              <span className="text-retro-cyan neon-text">LEVEL UP</span>
              <br />
              <span className="text-retro-pink">YOUR SKILLS</span>
            </h1>

            <p className="font-mono text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the ultimate learning adventure. Master new skills with our
              retro-styled courses and unlock your full potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pricing" className="retro-button">
                <span className="animate-pulse">🎮 START GAME</span>
              </Link>
              <Link href="/courses" className="retro-button-secondary">
                VIEW COURSES
              </Link>
            </div>

            <div className="mt-12 font-pixel text-sm text-retro-yellow animate-blink">
              PRESS START TO BEGIN
            </div>
          </div>
        </section>

        {/* Stats section */}
        <section className="py-16 px-4 bg-retro-dark">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '10K+', label: 'PLAYERS' },
                { value: '500+', label: 'COURSES' },
                { value: '99%', label: 'SUCCESS RATE' },
                { value: '24/7', label: 'SUPPORT' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-pixel text-3xl text-retro-cyan mb-2">
                    {stat.value}
                  </div>
                  <div className="font-mono text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="retro-card arcade-border">
              <h2 className="font-pixel text-2xl text-retro-yellow mb-4">
                READY TO PLAY?
              </h2>
              <p className="font-mono text-gray-300 mb-6">
                Choose your plan and start your learning journey today.
                No credit card required for free trial.
              </p>
              <Link href="/pricing" className="retro-button inline-block">
                🪙 INSERT COIN TO CONTINUE
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
