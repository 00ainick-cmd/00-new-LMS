import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Zap,
  Wrench,
  Radio,
  Award,
  Target,
  Gamepad2,
  Building2,
  Users,
  Trophy,
  Clock,
  ChevronRight
} from "lucide-react"

// Pixel art airplane SVG component
function PixelAirplane() {
  return (
    <svg
      className="pixel-airplane"
      viewBox="0 0 32 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fuselage */}
      <rect x="4" y="6" width="20" height="4" fill="hsl(220, 10%, 85%)" />
      {/* Nose */}
      <rect x="24" y="7" width="4" height="2" fill="hsl(220, 10%, 85%)" />
      <rect x="28" y="7" width="2" height="2" fill="hsl(180, 100%, 50%)" />
      {/* Tail */}
      <rect x="2" y="4" width="4" height="2" fill="hsl(220, 10%, 70%)" />
      <rect x="4" y="2" width="2" height="4" fill="hsl(220, 10%, 70%)" />
      {/* Wing */}
      <rect x="10" y="4" width="8" height="2" fill="hsl(220, 10%, 70%)" />
      <rect x="10" y="10" width="8" height="2" fill="hsl(220, 10%, 70%)" />
      {/* Cockpit */}
      <rect x="20" y="6" width="4" height="2" fill="hsl(180, 100%, 50%)" />
      {/* Engine glow */}
      <rect x="0" y="7" width="2" height="2" fill="hsl(300, 100%, 50%)" opacity="0.8" />
    </svg>
  )
}

// Training category data
const trainingCategories = [
  {
    title: "Fundamentals of Electricity",
    icon: Zap,
    accentColor: "cyan",
    bgGradient: "from-cyan-500/20 to-cyan-600/10",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    modules: 12,
    hours: 24,
    progress: 35,
    description: "Master electrical principles, circuits, and safety protocols essential for aircraft systems."
  },
  {
    title: "Fundamentals of Maintenance",
    icon: Wrench,
    accentColor: "magenta",
    bgGradient: "from-fuchsia-500/20 to-fuchsia-600/10",
    iconBg: "bg-fuchsia-500/20",
    iconColor: "text-fuchsia-400",
    modules: 10,
    hours: 20,
    progress: 60,
    description: "Learn inspection techniques, repair procedures, and documentation standards."
  },
  {
    title: "Fundamentals of Avionics Systems",
    icon: Radio,
    accentColor: "yellow",
    bgGradient: "from-yellow-500/20 to-yellow-600/10",
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    modules: 15,
    hours: 30,
    progress: 0,
    description: "Explore navigation, communication, and flight management system technologies."
  }
]

// Features data
const features = [
  {
    icon: Building2,
    title: "Built by AEA",
    description: "Developed by Aircraft Electronics Association for real-world readiness"
  },
  {
    icon: Target,
    title: "Hands-on Training",
    description: "Interactive simulators and troubleshooting scenarios"
  },
  {
    icon: Award,
    title: "Industry Recognized",
    description: "Certification valued by Part 145 repair stations nationwide"
  },
  {
    icon: Gamepad2,
    title: "Engaging Assessments",
    description: "Jeopardy-style quizzes and gamified learning experiences"
  }
]

// Stats data
const stats = [
  { label: "Active Technicians", value: "2,847", icon: Users },
  { label: "Repair Stations", value: "156", icon: Building2 },
  { label: "Badges Available", value: "42", icon: Trophy },
  { label: "Avg. Completion", value: "6 weeks", icon: Clock }
]

export default function Home() {
  // Simulating logged in state - in real app this would come from auth context
  const isLoggedIn = false

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="circuit-board-bg relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Pixel airplane animation */}
        <div className="absolute top-20 left-0 w-full">
          <PixelAirplane />
        </div>

        {/* Scanline overlay */}
        <div className="absolute inset-0 scanlines" />

        {/* Hero content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Logo/Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-caet-navy-light/50 border border-caet-cyan/30 mb-6">
            <span className="text-caet-cyan text-sm font-mono">AEA CERTIFIED</span>
          </div>

          {/* Main title */}
          <h1 className="text-4xl md:text-6xl font-bold text-caet-silver mb-4">
            <span className="text-caet-cyan">CAET:</span> Certified Aircraft
            <br />Electronics Technician
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-caet-silver-dark mb-8 font-light">
            Industry-Built Training for Part 145 Repair Stations
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/courses">
              <button className="arcade-btn px-8 py-4 rounded-lg text-lg">
                Start Training
              </button>
            </Link>
            <Button variant="outline" className="border-caet-silver/30 text-caet-silver hover:bg-caet-silver/10">
              Learn More
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Trusted by badge */}
          <p className="mt-8 text-caet-silver-dark/70 text-sm">
            Trusted by leading repair stations across North America
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Training Categories Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Training Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive curriculum designed by industry experts to prepare you for real-world challenges
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {trainingCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <div
                  key={category.title}
                  className={`category-card ${category.accentColor} bg-card rounded-xl p-6 cursor-pointer`}
                >
                  {/* Icon */}
                  <div className={`${category.iconBg} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className={`h-7 w-7 ${category.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4">
                    {category.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span>{category.modules} modules</span>
                    <span>•</span>
                    <span>{category.hours} hours</span>
                  </div>

                  {/* Progress bar (only shown if logged in) */}
                  {isLoggedIn && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className={category.iconColor}>{category.progress}%</span>
                      </div>
                      <div className="progress-bar h-2">
                        <div
                          className={`progress-bar-fill ${
                            category.accentColor === 'cyan' ? 'bg-cyan-500' :
                            category.accentColor === 'magenta' ? 'bg-fuchsia-500' :
                            'bg-yellow-500'
                          }`}
                          style={{ width: `${category.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <Link
                      href="/courses"
                      className={`text-sm font-medium ${category.iconColor} hover:underline inline-flex items-center`}
                    >
                      {isLoggedIn && category.progress > 0 ? 'Continue' : 'Start'} Learning
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose CAET?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The gold standard in aircraft electronics technician training
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={feature.title}
                  className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="feature-icon inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Statistics Bar */}
      <section className="py-12 px-4 bg-caet-navy">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const IconComponent = stat.icon
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-caet-cyan/20 mb-3">
                    <IconComponent className="h-5 w-5 text-caet-cyan" />
                  </div>
                  <div className="stat-number text-3xl md:text-4xl font-bold text-caet-silver mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-caet-silver-dark">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Advance Your Career?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of technicians who have earned their CAET certification
            and elevated their expertise in aircraft electronics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="bg-caet-cyan text-caet-navy hover:bg-caet-cyan/90">
                Create Free Account
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline">
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 Aircraft Electronics Association. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
