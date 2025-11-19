import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-jeopardy-gold mb-8 font-jeopardy tracking-wider">
          JEOPARDY!
        </h1>
        <p className="text-xl text-white mb-12 max-w-2xl">
          Test your knowledge with our Jeopardy-style assessment system.
          Challenge yourself, earn badges, and compete on the leaderboard!
        </p>

        <div className="flex gap-6 justify-center">
          <Link
            href="/admin/assessments/create"
            className="jeopardy-button px-8 py-4 rounded-lg text-lg"
          >
            Create Assessment
          </Link>
          <Link
            href="/assessments"
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-bold transition-colors"
          >
            View Assessments
          </Link>
        </div>
      </div>
    </main>
  );
}
