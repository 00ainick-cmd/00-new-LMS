import Link from 'next/link'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-arcade-dark">
      <Header />
      <main className="container py-20">
        <div className="text-center max-w-3xl mx-auto">
          <pre className="text-neon-green text-xs mb-8 hidden md:block">
{`
    ██████╗ ███████╗████████╗██████╗  ██████╗
    ██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗
    ██████╔╝█████╗     ██║   ██████╔╝██║   ██║
    ██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║
    ██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝
    ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝
     ██╗     ███╗   ███╗███████╗
     ██║     ████╗ ████║██╔════╝
     ██║     ██╔████╔██║███████╗
     ██║     ██║╚██╔╝██║╚════██║
     ███████╗██║ ╚═╝ ██║███████║
     ╚══════╝╚═╝     ╚═╝╚══════╝
`}
          </pre>

          <h1 className="font-pixel text-2xl md:text-3xl text-neon-blue mb-4 neon-glow-blue">
            LEARNING ARCADE
          </h1>

          <p className="text-lg text-muted-foreground mb-8">
            Level up your skills with our retro-styled learning platform.
            <br />
            Earn badges, complete quests, and become a master!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button variant="retro" size="lg" className="w-full sm:w-auto">
                INSERT COIN TO START
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                CONTINUE GAME
              </Button>
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border-2 border-neon-pink bg-arcade-grid">
              <div className="text-3xl mb-4">🏆</div>
              <h3 className="font-pixel text-xs text-neon-pink mb-2">EARN BADGES</h3>
              <p className="text-sm text-muted-foreground">
                Complete courses and unlock achievement badges
              </p>
            </div>

            <div className="p-6 border-2 border-neon-green bg-arcade-grid">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="font-pixel text-xs text-neon-green mb-2">TRACK PROGRESS</h3>
              <p className="text-sm text-muted-foreground">
                Monitor your learning journey with detailed stats
              </p>
            </div>

            <div className="p-6 border-2 border-neon-yellow bg-arcade-grid">
              <div className="text-3xl mb-4">🔔</div>
              <h3 className="font-pixel text-xs text-neon-yellow mb-2">STAY UPDATED</h3>
              <p className="text-sm text-muted-foreground">
                Get notifications for achievements and updates
              </p>
            </div>
          </div>

          <div className="mt-16 text-center text-muted-foreground text-sm">
            <p>Press START to begin your learning adventure!</p>
            <div className="mt-4 text-xs">
              ▲ ▲ ▼ ▼ ◀ ▶ ◀ ▶ B A
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
