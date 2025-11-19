import Link from "next/link"

export default function AdminPage() {
  return (
    <main className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-mono font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600 font-mono text-sm mt-1">
          Manage assessments, question banks, and student analytics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Assessment Generation Card */}
        <Link
          href="/admin/assessments/generate"
          className="block bg-white border-2 border-gray-200 rounded-lg shadow-md hover:border-yellow-500 hover:shadow-lg transition-all overflow-hidden group"
        >
          <div className="bg-yellow-400 p-4 group-hover:bg-yellow-500 transition-colors">
            <div className="text-4xl mb-2">📝</div>
            <h2 className="font-mono font-bold text-lg text-gray-900">
              Smart Assessment Generator
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 font-mono mb-4">
              Generate AI-powered assessments with multiple formats including quizzes,
              Jeopardy games, and arcade challenges.
            </p>
            <div className="flex flex-wrap gap-1">
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Quiz Generator
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Game Selector
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Multi-Format
              </span>
            </div>
          </div>
        </Link>

        {/* Question Bank Card */}
        <div className="block bg-white border-2 border-gray-200 rounded-lg shadow-md overflow-hidden">
          <div className="bg-blue-500 p-4">
            <div className="text-4xl mb-2">📚</div>
            <h2 className="font-mono font-bold text-lg text-white">
              Adaptive Question Bank
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 font-mono mb-4">
              Manage question pools, track performance, retire overused questions,
              and schedule monthly generation.
            </p>
            <div className="flex flex-wrap gap-1">
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                100+ Questions
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Auto-Retire
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Randomize
              </span>
            </div>
          </div>
        </div>

        {/* Analytics Card */}
        <div className="block bg-white border-2 border-gray-200 rounded-lg shadow-md overflow-hidden">
          <div className="bg-purple-500 p-4">
            <div className="text-4xl mb-2">📊</div>
            <h2 className="font-mono font-bold text-lg text-white">
              Performance Analytics
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 font-mono mb-4">
              Track student performance, identify problem areas, and generate
              targeted remedial content.
            </p>
            <div className="flex flex-wrap gap-1">
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Strengths/Weaknesses
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Remedial Content
              </span>
            </div>
          </div>
        </div>

        {/* Game Style Matching Card */}
        <div className="block bg-white border-2 border-gray-200 rounded-lg shadow-md overflow-hidden">
          <div className="bg-green-500 p-4">
            <div className="text-4xl mb-2">🎮</div>
            <h2 className="font-mono font-bold text-lg text-white">
              Game Style Matching
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 font-mono mb-4">
              CAET Strategic Game Selector automatically matches content to optimal
              game styles for engagement.
            </p>
            <div className="grid grid-cols-3 gap-1 text-center">
              <div className="bg-gray-50 p-1 rounded">
                <div>👻</div>
                <div className="text-[10px] font-mono">Pac-Man</div>
              </div>
              <div className="bg-gray-50 p-1 rounded">
                <div>🧱</div>
                <div className="text-[10px] font-mono">Tetris</div>
              </div>
              <div className="bg-gray-50 p-1 rounded">
                <div>🥊</div>
                <div className="text-[10px] font-mono">Fighter</div>
              </div>
              <div className="bg-gray-50 p-1 rounded">
                <div>🍄</div>
                <div className="text-[10px] font-mono">Mario</div>
              </div>
              <div className="bg-gray-50 p-1 rounded">
                <div>💨</div>
                <div className="text-[10px] font-mono">Sonic</div>
              </div>
            </div>
          </div>
        </div>

        {/* Lesson Plan Analyzer Card */}
        <div className="block bg-white border-2 border-gray-200 rounded-lg shadow-md overflow-hidden">
          <div className="bg-orange-500 p-4">
            <div className="text-4xl mb-2">🔍</div>
            <h2 className="font-mono font-bold text-lg text-white">
              Lesson Plan Analyzer
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 font-mono mb-4">
              Upload lesson plans and let AI extract objectives, vocabulary,
              and suggest question types.
            </p>
            <div className="flex flex-wrap gap-1">
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Auto-Extract
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-mono">
                Bloom&apos;s Taxonomy
              </span>
            </div>
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="block bg-white border-2 border-gray-200 rounded-lg shadow-md overflow-hidden">
          <div className="bg-gray-700 p-4">
            <div className="text-4xl mb-2">⏱️</div>
            <h2 className="font-mono font-bold text-lg text-white">
              Recent Activity
            </h2>
          </div>
          <div className="p-4">
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>System Online</span>
              </div>
              <div className="text-gray-500 italic">
                No recent generation jobs
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Retro Test Center Banner */}
      <div className="mt-8 bg-gray-900 rounded-lg p-6 text-center">
        <div className="inline-block">
          <div className="text-sm font-mono text-gray-400 mb-2">POWERED BY</div>
          <div className="text-2xl font-mono font-bold text-yellow-400 mb-1">
            SMART ASSESSMENT SYSTEM
          </div>
          <div className="text-xs font-mono text-gray-500">
            Aligned Quiz Generator & CAET Strategic Game Selector
          </div>
        </div>
        <div className="mt-4 flex justify-center gap-4">
          <div className="flex items-center gap-1 text-xs font-mono text-gray-400">
            <span className="text-green-500">●</span> AI Generation
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-gray-400">
            <span className="text-green-500">●</span> Adaptive Learning
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-gray-400">
            <span className="text-green-500">●</span> Performance Analytics
          </div>
        </div>
      </div>
    </main>
  )
}
