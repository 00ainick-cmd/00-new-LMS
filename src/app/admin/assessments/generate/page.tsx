"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  AssessmentFormat,
  GameStyle,
  DifficultyLevel,
  ModuleSelectionItem,
  LessonPlanAnalysis,
  GenerationResult,
  GameStyleRecommendation,
  AssessmentDashboardStats,
} from "@/types"

// Retro styling constants
const retroStyles = {
  scanline: "bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]",
  bubble: "w-4 h-4 rounded-full border-2 border-gray-400 hover:bg-gray-800 transition-colors cursor-pointer",
  pencilCursor: "cursor-[url('/pencil-cursor.png'),crosshair]",
}

export default function AssessmentGeneratePage() {
  // State management
  const [modules, setModules] = useState<ModuleSelectionItem[]>([])
  const [selectedModule, setSelectedModule] = useState<string>("")
  const [lessonPlanText, setLessonPlanText] = useState("")
  const [lessonPlanAnalysis, setLessonPlanAnalysis] = useState<LessonPlanAnalysis | null>(null)
  const [selectedFormat, setSelectedFormat] = useState<AssessmentFormat>(AssessmentFormat.TRADITIONAL_QUIZ)
  const [selectedGameStyle, setSelectedGameStyle] = useState<GameStyle>(GameStyle.NONE)
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>(DifficultyLevel.INTERMEDIATE)
  const [questionCount, setQuestionCount] = useState(20)
  const [selectedQuestionTypes, setSelectedQuestionTypes] = useState<string[]>(["multiple_choice", "true_false"])
  const [generationResult, setGenerationResult] = useState<GenerationResult | null>(null)
  const [gameStyleRecommendations, setGameStyleRecommendations] = useState<GameStyleRecommendation[]>([])
  const [stats, setStats] = useState<AssessmentDashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [activeTab, setActiveTab] = useState<"module" | "upload">("module")
  const [testingAnimation, setTestingAnimation] = useState(false)

  // Fetch modules on mount
  useEffect(() => {
    fetchModules()
    fetchStats()
  }, [])

  const fetchModules = async () => {
    try {
      const response = await fetch("/api/admin/assessments/modules")
      const data = await response.json()
      if (data.success) {
        setModules(data.data)
      }
    } catch (error) {
      console.error("Error fetching modules:", error)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/assessments/analytics")
      const data = await response.json()
      if (data.success) {
        setStats(data.data)
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  const analyzeLessonPlan = async () => {
    if (!lessonPlanText.trim()) return

    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/admin/assessments/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Uploaded Lesson Plan",
          content: lessonPlanText,
        }),
      })
      const data = await response.json()
      if (data.success) {
        setLessonPlanAnalysis(data.data.analysis)
        // Auto-set suggested values
        if (data.data.analysis.suggestedDifficulty) {
          setSelectedDifficulty(data.data.analysis.suggestedDifficulty)
        }
        if (data.data.analysis.suggestedQuestionTypes) {
          setSelectedQuestionTypes(data.data.analysis.suggestedQuestionTypes)
        }
        if (data.data.analysis.gameStyleRecommendations?.[0]) {
          setSelectedGameStyle(data.data.analysis.gameStyleRecommendations[0].style)
        }
      }
    } catch (error) {
      console.error("Error analyzing lesson plan:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const generateAssessment = async () => {
    setIsLoading(true)
    setTestingAnimation(true)

    try {
      const response = await fetch("/api/admin/assessments/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moduleId: selectedModule || undefined,
          format: selectedFormat,
          gameStyle: selectedGameStyle,
          questionCount,
          difficulty: selectedDifficulty,
          objectives: lessonPlanAnalysis?.objectives || [],
          vocabulary: lessonPlanAnalysis?.vocabulary || [],
          questionTypes: selectedQuestionTypes,
          includeExplanations: true,
        }),
      })
      const data = await response.json()
      if (data.success) {
        setGenerationResult(data.data.result)
        setGameStyleRecommendations(data.data.gameStyleRecommendations || [])
      }
    } catch (error) {
      console.error("Error generating assessment:", error)
    } finally {
      setIsLoading(false)
      setTimeout(() => setTestingAnimation(false), 2000)
    }
  }

  const formatLabels: Record<AssessmentFormat, string> = {
    TRADITIONAL_QUIZ: "Traditional Quiz",
    JEOPARDY_GAME: "Jeopardy Game",
    ARCADE_CHALLENGE: "Arcade Challenge",
    SCENARIO_PROBLEM: "Scenario Problems",
    TIMED_TROUBLESHOOT: "Timed Troubleshooting",
  }

  const gameStyleLabels: Record<GameStyle, { label: string; description: string; icon: string }> = {
    PACMAN: { label: "Pac-Man", description: "Navigation topics", icon: "👻" },
    TETRIS: { label: "Tetris", description: "Systematic procedures", icon: "🧱" },
    STREET_FIGHTER: { label: "Street Fighter", description: "Troubleshooting duels", icon: "🥊" },
    MARIO: { label: "Mario", description: "Progressive learning", icon: "🍄" },
    SONIC: { label: "Sonic", description: "Time-critical ops", icon: "💨" },
    NONE: { label: "None", description: "No game style", icon: "📝" },
  }

  const questionTypeOptions = [
    { id: "multiple_choice", label: "Multiple Choice" },
    { id: "true_false", label: "True/False" },
    { id: "short_answer", label: "Short Answer" },
    { id: "scenario", label: "Scenario" },
    { id: "troubleshooting", label: "Troubleshooting" },
    { id: "jeopardy", label: "Jeopardy" },
    { id: "arcade", label: "Arcade" },
  ]

  return (
    <div className="min-h-screen bg-gray-100 relative">
      {/* Scanline overlay for retro effect */}
      <div className={`fixed inset-0 pointer-events-none ${retroStyles.scanline} z-50`} />

      {/* Testing in Progress Animation */}
      {testingAnimation && (
        <div className="fixed inset-0 bg-black/80 z-40 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-mono text-red-500 animate-pulse mb-4">
              TESTING IN PROGRESS
            </div>
            <div className="flex justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 bg-red-500 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <div className="mt-4 text-gray-400 font-mono text-sm">
              Generating {questionCount} questions...
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gray-800 text-white py-4 px-6 border-b-4 border-yellow-500">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl">📋</div>
            <div>
              <h1 className="text-2xl font-mono font-bold">Smart Assessment Generator</h1>
              <p className="text-sm text-gray-400 font-mono">Powered by Aligned Quiz Generator & Game Selector Agents</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-green-600 px-2 py-1 rounded">SYSTEM ONLINE</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* Stats Bar */}
        {stats && (
          <div className="grid grid-cols-5 gap-4 mb-6">
            {[
              { label: "Total Assessments", value: stats.totalAssessments, icon: "📝" },
              { label: "Question Pools", value: stats.totalQuestionPools, icon: "📚" },
              { label: "Questions Generated", value: stats.totalQuestionsGenerated, icon: "❓" },
              { label: "Active Jobs", value: stats.activeGenerationJobs, icon: "⚙️" },
              { label: "Avg Performance", value: `${stats.averageQuestionPerformance}%`, icon: "📊" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border-2 border-gray-300 p-4 rounded shadow-md font-mono"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          {/* Left Panel - Input Selection */}
          <div className="col-span-2 space-y-6">
            {/* Module/Upload Toggle */}
            <div className="bg-white border-2 border-gray-300 rounded shadow-md overflow-hidden">
              <div className="flex border-b-2 border-gray-300">
                <button
                  onClick={() => setActiveTab("module")}
                  className={`flex-1 py-3 px-4 font-mono text-sm ${
                    activeTab === "module"
                      ? "bg-yellow-400 text-black font-bold"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  📁 SELECT MODULE
                </button>
                <button
                  onClick={() => setActiveTab("upload")}
                  className={`flex-1 py-3 px-4 font-mono text-sm ${
                    activeTab === "upload"
                      ? "bg-yellow-400 text-black font-bold"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  📄 UPLOAD LESSON PLAN
                </button>
              </div>

              <div className="p-4">
                {activeTab === "module" ? (
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-mono font-bold text-gray-700 uppercase">
                        Select Module
                      </span>
                      <select
                        value={selectedModule}
                        onChange={(e) => setSelectedModule(e.target.value)}
                        className="mt-1 block w-full border-2 border-gray-300 rounded p-2 font-mono bg-white focus:border-yellow-500 focus:ring-0"
                      >
                        <option value="">-- Choose a module --</option>
                        {modules.map((module) => (
                          <option key={module.id} value={module.id}>
                            {module.courseTitle} - {module.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    {selectedModule && (
                      <div className="text-xs font-mono text-gray-500 bg-gray-50 p-2 rounded">
                        {modules.find(m => m.id === selectedModule)?.existingAssessments || 0} existing assessments
                        {" | "}
                        {modules.find(m => m.id === selectedModule)?.existingQuestionPools || 0} question pools
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-mono font-bold text-gray-700 uppercase">
                        Paste Lesson Plan Content
                      </span>
                      <textarea
                        value={lessonPlanText}
                        onChange={(e) => setLessonPlanText(e.target.value)}
                        rows={8}
                        placeholder="Paste your lesson plan here. The agent will analyze learning objectives, key vocabulary, and suggest question types..."
                        className="mt-1 block w-full border-2 border-gray-300 rounded p-2 font-mono text-sm bg-white focus:border-yellow-500 focus:ring-0"
                      />
                    </label>
                    <Button
                      onClick={analyzeLessonPlan}
                      disabled={!lessonPlanText.trim() || isAnalyzing}
                      className="bg-blue-600 hover:bg-blue-700 font-mono"
                    >
                      {isAnalyzing ? "ANALYZING..." : "🔍 ANALYZE LESSON PLAN"}
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Analysis Results */}
            {lessonPlanAnalysis && (
              <div className="bg-white border-2 border-green-400 rounded shadow-md p-4">
                <h3 className="font-mono font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span className="text-lg">✅</span> ANALYSIS COMPLETE
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                  <div>
                    <h4 className="font-bold text-gray-700 mb-2">Learning Objectives ({lessonPlanAnalysis.objectives.length})</h4>
                    <ul className="space-y-1 text-xs">
                      {lessonPlanAnalysis.objectives.slice(0, 5).map((obj, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-green-500">•</span>
                          <span className="line-clamp-2">{obj.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-700 mb-2">Key Vocabulary ({lessonPlanAnalysis.vocabulary.length})</h4>
                    <div className="flex flex-wrap gap-1">
                      {lessonPlanAnalysis.vocabulary.slice(0, 8).map((vocab, i) => (
                        <span key={i} className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs">
                          {vocab.term}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {lessonPlanAnalysis.gameStyleRecommendations.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <h4 className="font-bold text-gray-700 mb-2 text-sm">Recommended Game Style</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {gameStyleLabels[lessonPlanAnalysis.gameStyleRecommendations[0].style].icon}
                      </span>
                      <span className="font-mono text-sm">
                        {gameStyleLabels[lessonPlanAnalysis.gameStyleRecommendations[0].style].label}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({Math.round(lessonPlanAnalysis.gameStyleRecommendations[0].confidence * 100)}% confidence)
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Generation Options */}
            <div className="bg-white border-2 border-gray-300 rounded shadow-md p-4">
              <h3 className="font-mono font-bold text-gray-700 mb-4 uppercase">
                Generation Options
              </h3>

              {/* Assessment Format - Bubble Sheet Style */}
              <div className="mb-6">
                <label className="text-sm font-mono font-bold text-gray-700 uppercase block mb-3">
                  Assessment Format
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {Object.entries(formatLabels).map(([format, label]) => (
                    <button
                      key={format}
                      onClick={() => setSelectedFormat(format as AssessmentFormat)}
                      className={`p-3 border-2 rounded font-mono text-xs text-center transition-all ${
                        selectedFormat === format
                          ? "border-yellow-500 bg-yellow-50 text-yellow-800"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className={`mx-auto mb-2 w-4 h-4 rounded-full border-2 ${
                        selectedFormat === format
                          ? "bg-yellow-500 border-yellow-600"
                          : "border-gray-400"
                      }`} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Game Style Selection */}
              <div className="mb-6">
                <label className="text-sm font-mono font-bold text-gray-700 uppercase block mb-3">
                  Game Style (CAET Strategic Game Selector)
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {Object.entries(gameStyleLabels).map(([style, info]) => (
                    <button
                      key={style}
                      onClick={() => setSelectedGameStyle(style as GameStyle)}
                      className={`p-3 border-2 rounded font-mono text-xs text-center transition-all ${
                        selectedGameStyle === style
                          ? "border-purple-500 bg-purple-50 text-purple-800"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className="text-2xl mb-1">{info.icon}</div>
                      <div className="font-bold">{info.label}</div>
                      <div className="text-[10px] text-gray-500">{info.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty and Question Count */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-mono font-bold text-gray-700 uppercase block mb-2">
                    Difficulty Level
                  </label>
                  <div className="flex gap-2">
                    {Object.values(DifficultyLevel).map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedDifficulty(level)}
                        className={`flex-1 py-2 px-3 border-2 rounded font-mono text-xs ${
                          selectedDifficulty === level
                            ? "border-blue-500 bg-blue-50 text-blue-800 font-bold"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-mono font-bold text-gray-700 uppercase block mb-2">
                    Question Count: {questionCount}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                    className="w-full accent-yellow-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 font-mono">
                    <span>10</span>
                    <span>50</span>
                    <span>100</span>
                  </div>
                </div>
              </div>

              {/* Question Types */}
              <div className="mb-6">
                <label className="text-sm font-mono font-bold text-gray-700 uppercase block mb-3">
                  Question Types (Select Multiple)
                </label>
                <div className="flex flex-wrap gap-2">
                  {questionTypeOptions.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSelectedQuestionTypes(prev =>
                          prev.includes(type.id)
                            ? prev.filter(t => t !== type.id)
                            : [...prev, type.id]
                        )
                      }}
                      className={`px-3 py-2 border-2 rounded font-mono text-xs flex items-center gap-2 ${
                        selectedQuestionTypes.includes(type.id)
                          ? "border-green-500 bg-green-50 text-green-800"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-sm border ${
                        selectedQuestionTypes.includes(type.id)
                          ? "bg-green-500 border-green-600"
                          : "border-gray-400"
                      }`}>
                        {selectedQuestionTypes.includes(type.id) && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                          </svg>
                        )}
                      </div>
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={generateAssessment}
                disabled={isLoading || (!selectedModule && !lessonPlanAnalysis)}
                className="w-full bg-green-600 hover:bg-green-700 font-mono text-lg py-6"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    GENERATING...
                  </span>
                ) : (
                  "🚀 GENERATE ASSESSMENT"
                )}
              </Button>
            </div>
          </div>

          {/* Right Panel - Preview & Results */}
          <div className="space-y-6">
            {/* Generation Result Preview */}
            {generationResult ? (
              <div className="bg-white border-2 border-green-500 rounded shadow-md">
                <div className="bg-green-500 text-white py-2 px-4 font-mono font-bold flex items-center gap-2">
                  <span>✅</span> GENERATION COMPLETE
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <h4 className="font-mono font-bold text-gray-700">
                      {generationResult.assessment.title}
                    </h4>
                    <p className="text-xs text-gray-500 font-mono">
                      {generationResult.assessment.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-gray-50 p-2 rounded">
                      <div className="text-gray-500">Questions</div>
                      <div className="font-bold text-lg">{generationResult.metadata.questionsGenerated}</div>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <div className="text-gray-500">Duration</div>
                      <div className="font-bold text-lg">{generationResult.metadata.estimatedDuration} min</div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-mono font-bold text-xs text-gray-700 mb-2">
                      Question Preview
                    </h5>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {generationResult.assessment.questions.slice(0, 5).map((q, i) => (
                        <div key={i} className="bg-gray-50 p-2 rounded text-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="bg-yellow-200 text-yellow-800 px-1.5 py-0.5 rounded font-bold">
                              Q{i + 1}
                            </span>
                            <span className="text-gray-500 uppercase">{q.type.replace(/_/g, " ")}</span>
                          </div>
                          <p className="font-mono line-clamp-2">{q.question}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 font-mono text-xs">
                      💾 SAVE TO POOL
                    </Button>
                    <Button className="flex-1 bg-purple-600 hover:bg-purple-700 font-mono text-xs">
                      📤 EXPORT
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border-2 border-dashed border-gray-300 rounded p-8 text-center">
                <div className="text-4xl mb-2">📋</div>
                <p className="font-mono text-sm text-gray-500">
                  Generated assessment will appear here
                </p>
              </div>
            )}

            {/* Game Style Recommendations */}
            {gameStyleRecommendations.length > 0 && (
              <div className="bg-white border-2 border-purple-300 rounded shadow-md">
                <div className="bg-purple-100 py-2 px-4 font-mono font-bold text-purple-800 text-sm">
                  🎮 GAME STYLE ANALYSIS
                </div>
                <div className="p-4 space-y-2">
                  {gameStyleRecommendations.map((rec, i) => (
                    <div key={i} className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{gameStyleLabels[rec.style].icon}</span>
                        <span>{gameStyleLabels[rec.style].label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-gray-200 rounded overflow-hidden">
                          <div
                            className="h-full bg-purple-500"
                            style={{ width: `${rec.confidence * 100}%` }}
                          />
                        </div>
                        <span className="text-gray-500">{Math.round(rec.confidence * 100)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bubble Sheet Decoration */}
            <div className="bg-white border-2 border-gray-300 rounded shadow-md p-4">
              <h4 className="font-mono font-bold text-xs text-gray-500 mb-3 uppercase">
                Answer Sheet Preview
              </h4>
              <div className="grid grid-cols-5 gap-2">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <span className="text-[10px] font-mono text-gray-400 w-4">{i + 1}</span>
                    <div className="flex gap-0.5">
                      {["A", "B", "C", "D"].map((opt) => (
                        <div
                          key={opt}
                          className={`w-2 h-2 rounded-full border border-gray-400 ${
                            Math.random() > 0.7 ? "bg-gray-800" : ""
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-center">
                <span className="text-[10px] font-mono text-gray-400">
                  USE #2 PENCIL ONLY
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 px-6 mt-8 font-mono text-xs text-center">
        <p>Smart Assessment System v1.0 | Powered by Aligned Quiz Generator & CAET Strategic Game Selector</p>
      </footer>
    </div>
  )
}
