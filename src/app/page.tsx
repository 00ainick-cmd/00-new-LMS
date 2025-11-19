import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="font-bold text-2xl">CAET</div>
            <div className="text-sm opacity-90">by AEA</div>
          </div>
          <nav className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                Login
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="secondary">
                Register
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl font-bold tracking-tight">
            Continuing Aviation Education & Training
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AEA's comprehensive training platform for aviation professionals.
            Enhance your skills with FAA Part 145 compliant courses designed for
            today's aviation maintenance industry.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/courses">
              <Button size="lg" className="text-lg px-8">
                Browse Courses
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Three Training Categories */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Training Categories</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Choose from our specialized training programs designed to meet
            FAA Part 145 requirements and industry standards.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Initial Training */}
            <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Initial Training</h3>
              <p className="text-muted-foreground mb-4">
                Foundational courses for new technicians entering the aviation
                maintenance field. Build essential skills and knowledge required
                for Part 145 certification.
              </p>
              <Link href="/courses?category=initial" className="text-primary font-medium hover:underline">
                View Courses →
              </Link>
            </div>

            {/* Recurrent Training */}
            <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Recurrent Training</h3>
              <p className="text-muted-foreground mb-4">
                Stay current with mandatory refresher courses. Maintain your
                certifications and keep up with the latest industry regulations
                and best practices.
              </p>
              <Link href="/courses?category=recurrent" className="text-primary font-medium hover:underline">
                View Courses →
              </Link>
            </div>

            {/* Specialized Training */}
            <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Specialized Training</h3>
              <p className="text-muted-foreground mb-4">
                Advanced courses for specific systems, equipment, and
                manufacturer certifications. Expand your expertise in
                avionics, instruments, and more.
              </p>
              <Link href="/courses?category=specialized" className="text-primary font-medium hover:underline">
                View Courses →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Part 145 Focus Section */}
      <section className="bg-muted py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">FAA Part 145 Compliant Training</h2>
              <p className="text-muted-foreground mb-6">
                All CAET courses are developed to meet or exceed FAA Part 145
                training requirements. Our curriculum is designed by industry
                experts and reviewed regularly to ensure compliance with current
                regulations.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Meets FAA Part 145 repair station training requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Comprehensive documentation for audit compliance</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Certificates of completion for training records</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Regular content updates to reflect regulatory changes</span>
                </li>
              </ul>
            </div>
            <div className="bg-card border rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-4">Why Choose CAET?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">40+</span>
                  </div>
                  <span className="text-sm">Years of AEA industry expertise</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">100+</span>
                  </div>
                  <span className="text-sm">Available training courses</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">24/7</span>
                  </div>
                  <span className="text-sm">Access to online learning materials</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Advance Your Career?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of aviation professionals who trust CAET for their
            continuing education needs. Start your training journey today.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="text-lg px-8">
                Create Account
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Explore Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="font-bold text-xl mb-2">CAET</div>
              <p className="text-sm opacity-80">
                Continuing Aviation Education & Training by the Aircraft Electronics Association
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Training</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><Link href="/courses?category=initial" className="hover:opacity-100">Initial Training</Link></li>
                <li><Link href="/courses?category=recurrent" className="hover:opacity-100">Recurrent Training</Link></li>
                <li><Link href="/courses?category=specialized" className="hover:opacity-100">Specialized Training</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><Link href="/courses" className="hover:opacity-100">Course Catalog</Link></li>
                <li><Link href="#" className="hover:opacity-100">Part 145 Info</Link></li>
                <li><Link href="#" className="hover:opacity-100">FAQs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Account</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><Link href="/auth/login" className="hover:opacity-100">Login</Link></li>
                <li><Link href="/auth/register" className="hover:opacity-100">Register</Link></li>
                <li><Link href="/dashboard" className="hover:opacity-100">Dashboard</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
            <p>&copy; {new Date().getFullYear()} Aircraft Electronics Association. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
