'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface PracticeQuestionsProps {
  questions: Question[]
  className?: string
}

export function PracticeQuestions({ questions, className }: PracticeQuestionsProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<boolean[]>(new Array(questions.length).fill(false))

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const checkAnswer = () => {
    if (selectedAnswer === null) return
    setShowResult(true)
    if (isCorrect && !answered[currentQuestion]) {
      setScore(prev => prev + 1)
      const newAnswered = [...answered]
      newAnswered[currentQuestion] = true
      setAnswered(newAnswered)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswered(new Array(questions.length).fill(false))
  }

  return (
    <div className={cn('rounded-lg border bg-card p-6', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Practice Questions</h3>
        <span className="text-sm text-muted-foreground">
          {currentQuestion + 1} of {questions.length}
        </span>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-1 mb-6">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentQuestion(i)
              setSelectedAnswer(null)
              setShowResult(false)
            }}
            className={cn(
              'w-2 h-2 rounded-full transition-colors',
              i === currentQuestion
                ? 'bg-primary'
                : answered[i]
                ? 'bg-green-500'
                : 'bg-secondary'
            )}
          />
        ))}
      </div>

      <p className="text-sm font-medium mb-4">{question.question}</p>

      <div className="space-y-2 mb-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            disabled={showResult}
            className={cn(
              'w-full text-left p-3 rounded-lg border text-sm transition-colors',
              selectedAnswer === index
                ? showResult
                  ? index === question.correctAnswer
                    ? 'border-green-500 bg-green-50 dark:bg-green-950/30'
                    : 'border-red-500 bg-red-50 dark:bg-red-950/30'
                  : 'border-primary bg-primary/5'
                : showResult && index === question.correctAnswer
                ? 'border-green-500 bg-green-50 dark:bg-green-950/30'
                : 'border-border hover:border-primary/50 hover:bg-secondary/50'
            )}
          >
            <span className="font-medium mr-2">
              {String.fromCharCode(65 + index)}.
            </span>
            {option}
          </button>
        ))}
      </div>

      {showResult && (
        <div
          className={cn(
            'p-3 rounded-lg text-sm mb-4',
            isCorrect
              ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300'
              : 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300'
          )}
        >
          <p className="font-medium mb-1">
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </p>
          <p>{question.explanation}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Score: {score}/{questions.length}
        </div>
        <div className="flex items-center gap-2">
          {currentQuestion > 0 && (
            <Button variant="outline" size="sm" onClick={previousQuestion}>
              Previous
            </Button>
          )}
          {!showResult ? (
            <Button size="sm" onClick={checkAnswer} disabled={selectedAnswer === null}>
              Check Answer
            </Button>
          ) : currentQuestion < questions.length - 1 ? (
            <Button size="sm" onClick={nextQuestion}>
              Next
            </Button>
          ) : (
            <Button size="sm" onClick={resetQuiz}>
              Restart
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

// Sample questions generator for demo
export function generateSampleQuestions(moduleTitle: string): Question[] {
  return [
    {
      id: '1',
      question: `What is the primary purpose of understanding ${moduleTitle.toLowerCase()}?`,
      options: [
        'For academic knowledge only',
        'To perform safe and effective maintenance',
        'To pass regulatory exams',
        'For troubleshooting only'
      ],
      correctAnswer: 1,
      explanation: 'Understanding this topic enables technicians to perform safe, effective maintenance procedures that ensure aircraft airworthiness.'
    },
    {
      id: '2',
      question: 'Which document type provides the most current maintenance information?',
      options: [
        'Original equipment manual',
        'Service bulletins and revisions',
        'Training materials',
        'Textbooks'
      ],
      correctAnswer: 1,
      explanation: 'Service bulletins and revisions provide the most current maintenance information and must always be consulted for up-to-date procedures.'
    },
    {
      id: '3',
      question: 'What is required before returning an aircraft to service?',
      options: [
        'Visual inspection only',
        'Proper documentation and sign-off',
        'Manager approval',
        'Customer acceptance'
      ],
      correctAnswer: 1,
      explanation: 'Proper documentation and authorized sign-off are required per Part 145 regulations before any aircraft can be returned to service.'
    }
  ]
}
