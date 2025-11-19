'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Home, RefreshCw, Gamepad2 } from 'lucide-react'

// Simple snake game as easter egg
function SnakeGame() {
  const [gameStarted, setGameStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 15, y: 15 })
  const [direction, setDirection] = useState({ x: 0, y: 0 })

  const gridSize = 20
  const cellSize = 15

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }])
    setFood({ x: 15, y: 15 })
    setDirection({ x: 0, y: 0 })
    setScore(0)
    setGameOver(false)
  }

  const spawnFood = useCallback(() => {
    return {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize)
    }
  }, [])

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 })
          break
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 })
          break
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 })
          break
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 })
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameStarted, gameOver, direction])

  useEffect(() => {
    if (!gameStarted || gameOver || (direction.x === 0 && direction.y === 0)) return

    const gameLoop = setInterval(() => {
      setSnake(prevSnake => {
        const newHead = {
          x: (prevSnake[0].x + direction.x + gridSize) % gridSize,
          y: (prevSnake[0].y + direction.y + gridSize) % gridSize
        }

        // Check collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true)
          return prevSnake
        }

        const newSnake = [newHead, ...prevSnake]

        // Check if food eaten
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10)
          setFood(spawnFood())
        } else {
          newSnake.pop()
        }

        return newSnake
      })
    }, 150)

    return () => clearInterval(gameLoop)
  }, [gameStarted, gameOver, direction, food, spawnFood])

  if (!gameStarted) {
    return (
      <Button
        variant="pixel"
        onClick={() => setGameStarted(true)}
        className="mt-4"
      >
        <Gamepad2 className="w-4 h-4 mr-2" />
        Play Snake
      </Button>
    )
  }

  return (
    <div className="mt-6">
      <div className="text-center mb-2 font-mono text-sm">
        Score: {score} {gameOver && '- GAME OVER!'}
      </div>
      <div
        className="border-2 border-primary bg-black relative"
        style={{ width: gridSize * cellSize, height: gridSize * cellSize }}
      >
        {snake.map((segment, i) => (
          <div
            key={i}
            className="absolute bg-green-500"
            style={{
              width: cellSize - 1,
              height: cellSize - 1,
              left: segment.x * cellSize,
              top: segment.y * cellSize,
            }}
          />
        ))}
        <div
          className="absolute bg-red-500"
          style={{
            width: cellSize - 1,
            height: cellSize - 1,
            left: food.x * cellSize,
            top: food.y * cellSize,
          }}
        />
      </div>
      {gameOver && (
        <Button
          variant="outline"
          size="sm"
          onClick={resetGame}
          className="mt-2"
        >
          <RefreshCw className="w-3 h-3 mr-1" />
          Play Again
        </Button>
      )}
      {!gameOver && direction.x === 0 && direction.y === 0 && (
        <p className="text-xs text-muted-foreground mt-2">Use arrow keys to move</p>
      )}
    </div>
  )
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
        >
          <div className="text-9xl font-bold font-mono text-primary mb-4">
            404
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Oops! Looks like this page went on an adventure and got lost.
            While you&apos;re here, why not play a quick game?
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Button asChild>
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Link>
            </Button>
            <Button variant="outline" onClick={() => window.history.back()}>
              Go Back
            </Button>
          </div>

          <SnakeGame />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-muted-foreground mt-8"
        >
          Error Code: 404 | The requested URL was not found on this server.
        </motion.p>
      </div>
    </div>
  )
}
