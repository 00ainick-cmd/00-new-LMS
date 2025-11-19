"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  GenerationResult,
  AssessmentQuestion,
  JeopardyBoard,
  ArcadeChallenge,
  GameStyle,
} from "@/types"

interface AssessmentPreviewProps {
  result: GenerationResult
  onSave?: () => void
  onExport?: () => void
}

export function AssessmentPreview({ result, onSave, onExport }: AssessmentPreviewProps) {
  const [activeView, setActiveView] = useState<"questions" | "jeopardy" | "arcade">("questions")
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null)

  const { assessment, metadata } = result

  const gameStyleLabels: Record<GameStyle, { label: string; icon: string }> = {
    PACMAN: { label: "Pac-Man", icon: "👻" },
    TETRIS: { label: "Tetris", icon: "🧱" },
    STREET_FIGHTER: { label: "Street Fighter", icon: "🥊" },
    MARIO: { label: "Mario", icon: "🍄" },
    SONIC: { label: "Sonic", icon: "💨" },
    NONE: { label: "None", icon: "📝" },
  }

  const getQuestionTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      multiple_choice: "🔘",
      true_false: "✓✗",
      short_answer: "✏️",
      scenario: "📋",
      troubleshooting: "🔧",
      jeopardy: "❓",
      arcade: "🎮",
    }
    return icons[type] || "❓"
  }

  const renderQuestionPreview = (question: AssessmentQuestion, index: number) => {
    const isExpanded = expandedQuestion === question.id

    return (
      <div
        key={question.id}
        className={`border-2 rounded p-3 cursor-pointer transition-all ${
          isExpanded ? "border-yellow-500 bg-yellow-50" : "border-gray-200 hover:border-gray-300"
        }`}
        onClick={() => setExpandedQuestion(isExpanded ? null : question.id)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-2 flex-1">
            <span className="bg-gray-800 text-white text-xs px-2 py-0.5 rounded font-mono">
              {index + 1}
            </span>
            <span className="text-lg">{getQuestionTypeIcon(question.type)}</span>
            <div className="flex-1">
              <p className="font-mono text-sm line-clamp-2">{question.question}</p>
              {isExpanded && (
                <div className="mt-3 space-y-2">
                  {/* Show options for multiple choice */}
                  {question.type === "multiple_choice" && (
                    <div className="space-y-1">
                      {question.options.map((opt, i) => (
                        <div
                          key={i}
                          className={`flex items-center gap-2 text-xs font-mono p-1 rounded ${
                            String.fromCharCode(65 + i) === question.correctAnswer
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-50"
                          }`}
                        >
                          <span className="font-bold">{String.fromCharCode(65 + i)}.</span>
                          <span>{opt}</span>
                          {String.fromCharCode(65 + i) === question.correctAnswer && (
                            <span className="ml-auto text-green-600">✓</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Show correct answer for T/F */}
                  {question.type === "true_false" && (
                    <div className="text-xs font-mono bg-green-100 text-green-800 p-2 rounded">
                      Correct Answer: {question.correctAnswer ? "TRUE" : "FALSE"}
                    </div>
                  )}

                  {/* Show scenario details */}
                  {question.type === "scenario" && "scenario" in question && (
                    <div className="text-xs font-mono bg-blue-50 p-2 rounded">
                      <p className="font-bold mb-1">Scenario:</p>
                      <p>{question.scenario}</p>
                    </div>
                  )}

                  {/* Show troubleshooting details */}
                  {question.type === "troubleshooting" && "symptoms" in question && (
                    <div className="text-xs font-mono space-y-2">
                      <div className="bg-red-50 p-2 rounded">
                        <p className="font-bold mb-1">Symptoms:</p>
                        <ul className="list-disc list-inside">
                          {question.symptoms.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-green-50 p-2 rounded">
                        <p className="font-bold mb-1">Resolution Steps:</p>
                        <ol className="list-decimal list-inside">
                          {question.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="text-right ml-2">
            <span className="text-xs font-mono text-gray-500">{question.points} pts</span>
          </div>
        </div>
      </div>
    )
  }

  const renderJeopardyBoard = (board: JeopardyBoard) => {
    return (
      <div className="bg-blue-900 p-4 rounded-lg">
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${board.categories.length}, 1fr)` }}>
          {/* Category Headers */}
          {board.categories.map((cat, i) => (
            <div
              key={i}
              className="bg-blue-800 text-white text-center py-3 px-2 rounded font-mono font-bold text-xs"
            >
              {cat.name}
            </div>
          ))}

          {/* Question Values */}
          {board.pointValues.map((points) => (
            board.categories.map((cat, catIndex) => {
              const question = cat.questions.find(q => q.points === points)
              return (
                <div
                  key={`${catIndex}-${points}`}
                  className={`text-center py-4 rounded font-mono font-bold cursor-pointer transition-all ${
                    question
                      ? "bg-yellow-500 text-blue-900 hover:bg-yellow-400"
                      : "bg-blue-700 text-blue-400"
                  }`}
                >
                  ${points}
                </div>
              )
            })
          ))}
        </div>
      </div>
    )
  }

  const renderArcadeChallenge = (challenges: ArcadeChallenge[]) => {
    return (
      <div className="space-y-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="bg-gray-900 text-white p-4 rounded-lg font-mono"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {gameStyleLabels[challenge.gameStyle].icon}
                </span>
                <span className="font-bold">{challenge.title}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span>❤️ x{challenge.lives}</span>
                <span>⏱️ {challenge.timeLimit}s</span>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-3">
              {challenge.questions.map((q, i) => (
                <div
                  key={i}
                  className="bg-gray-800 p-2 rounded text-center text-xs"
                >
                  Q{i + 1}
                  <div className="text-yellow-400">{q.points}pts</div>
                </div>
              ))}
            </div>

            {challenge.powerUps && (
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>Power-ups:</span>
                {challenge.powerUps.map((pu, i) => (
                  <span key={i} className="bg-purple-600 px-2 py-0.5 rounded">
                    {pu}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white border-2 border-gray-300 rounded shadow-md">
      {/* Header */}
      <div className="bg-gray-800 text-white py-3 px-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-mono font-bold">{assessment.title}</h3>
            <p className="text-xs text-gray-400">{assessment.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">
              {gameStyleLabels[assessment.gameStyle].icon}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-4 gap-2 p-3 bg-gray-50 border-b">
        <div className="text-center">
          <div className="text-lg font-bold font-mono">{metadata.questionsGenerated}</div>
          <div className="text-xs text-gray-500">Questions</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold font-mono">{metadata.estimatedDuration} min</div>
          <div className="text-xs text-gray-500">Duration</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold font-mono">{metadata.objectivesCovered.length}</div>
          <div className="text-xs text-gray-500">Objectives</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold font-mono">{metadata.vocabularyUsed.length}</div>
          <div className="text-xs text-gray-500">Vocab Terms</div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveView("questions")}
          className={`flex-1 py-2 px-3 text-xs font-mono ${
            activeView === "questions"
              ? "bg-yellow-400 text-black font-bold"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          📝 Questions
        </button>
        {assessment.jeopardyBoard && (
          <button
            onClick={() => setActiveView("jeopardy")}
            className={`flex-1 py-2 px-3 text-xs font-mono ${
              activeView === "jeopardy"
                ? "bg-yellow-400 text-black font-bold"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            🎯 Jeopardy
          </button>
        )}
        {assessment.arcadeChallenges && (
          <button
            onClick={() => setActiveView("arcade")}
            className={`flex-1 py-2 px-3 text-xs font-mono ${
              activeView === "arcade"
                ? "bg-yellow-400 text-black font-bold"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            🎮 Arcade
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {activeView === "questions" && (
          <div className="space-y-2">
            {assessment.questions.map((q, i) => renderQuestionPreview(q, i))}
          </div>
        )}

        {activeView === "jeopardy" && assessment.jeopardyBoard && (
          renderJeopardyBoard(assessment.jeopardyBoard)
        )}

        {activeView === "arcade" && assessment.arcadeChallenges && (
          renderArcadeChallenge(assessment.arcadeChallenges)
        )}
      </div>

      {/* Actions */}
      <div className="p-3 bg-gray-50 border-t flex gap-2">
        <Button
          onClick={onSave}
          className="flex-1 bg-green-600 hover:bg-green-700 font-mono text-xs"
        >
          💾 Save to Question Bank
        </Button>
        <Button
          onClick={onExport}
          className="flex-1 bg-blue-600 hover:bg-blue-700 font-mono text-xs"
        >
          📤 Export Assessment
        </Button>
      </div>
    </div>
  )
}
