import React from 'react'
import { generateShareText } from '../utils/gameLogic'

interface StatsModalProps {
  isOpen: boolean
  won: boolean
  guesses: string[]
  solution: string
  onPlayAgain: () => void
  onCreateNew: () => void
}

function StatsModal({ isOpen, won, guesses, solution, onPlayAgain, onCreateNew }: StatsModalProps) {
  if (!isOpen) return null

  const shareText = generateShareText(guesses, solution, won)
  const [copied, setCopied] = React.useState(false)

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-wordle-dark-gray rounded-lg p-8 max-w-md w-full space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">
            {won ? '🎉 Congratulations!' : '😔 Game Over'}
          </h2>
          <p className="text-xl text-gray-300">
            {won
              ? `You solved it in ${guesses.length} ${guesses.length === 1 ? 'try' : 'tries'}!`
              : `The word was: ${solution}`}
          </p>
        </div>

        <div className="bg-wordle-bg rounded-lg p-4">
          <p className="text-sm text-gray-400 mb-2">Your Progress:</p>
          <div className="space-y-1 font-mono text-lg">
            {shareText.split('\n').slice(2).map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleShare}
            className="w-full bg-wordle-green hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
          >
            {copied ? '✓ Copied!' : '📋 Share Results'}
          </button>

          <div className="flex gap-3">
            <button
              onClick={onPlayAgain}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Play Again
            </button>
            <button
              onClick={onCreateNew}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Create New
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsModal

