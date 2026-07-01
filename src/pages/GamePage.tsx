import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { decodeGameData, getTimeRemaining } from '../utils/urlEncoding'
import { saveGameState, loadGameState, initializeGameState } from '../utils/localStorage'
import { getKeyboardState, isValidGuessLength } from '../utils/gameLogic'
import { isValidEnglishWord } from '../utils/dictionary'
import GameBoard from '../components/GameBoard'
import Keyboard from '../components/Keyboard'
import StatsModal from '../components/StatsModal'
import { GameState } from '../types/game'

function GamePage() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  
  const [gameData, setGameData] = useState<{ word: string; createdAt: number } | null>(null)
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [error, setError] = useState<string>('')
  const [showModal, setShowModal] = useState(false)
  const [message, setMessage] = useState('')

  // Initialize game
  useEffect(() => {
    if (!gameId) {
      setError('Invalid game URL')
      return
    }

    const decoded = decodeGameData(gameId)
    
    if (!decoded) {
      setError('This game has expired or is invalid. Games are only valid for 24 hours.')
      return
    }

    setGameData(decoded)
    
    // Try to load existing game state
    const savedState = loadGameState(gameId)
    
    if (savedState) {
      setGameState(savedState)
      // Show modal if game is already over
      if (savedState.status !== 'playing') {
        setShowModal(true)
      }
    } else {
      // Initialize new game
      const newState = initializeGameState(decoded.word)
      setGameState(newState)
      saveGameState(gameId, newState)
    }
  }, [gameId])

  // Handle keyboard input
  const handleKeyPress = useCallback((key: string) => {
    if (!gameState || gameState.status !== 'playing') return

    if (key === 'ENTER') {
      void handleSubmitGuess()
    } else if (key === 'BACKSPACE') {
      setGameState((prev) => {
        if (!prev) return prev
        const newState = { ...prev, currentGuess: prev.currentGuess.slice(0, -1) }
        return newState
      })
    } else if (key.length === 1 && /^[A-Z]$/.test(key)) {
      setGameState((prev) => {
        if (!prev || prev.currentGuess.length >= prev.solution.length) return prev
        const newState = { ...prev, currentGuess: prev.currentGuess + key }
        return newState
      })
    }
  }, [gameState])

  // Handle physical keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showModal) return // Don't handle keyboard when modal is open
      
      const key = e.key.toUpperCase()
      
      if (key === 'ENTER') {
        handleKeyPress('ENTER')
      } else if (key === 'BACKSPACE') {
        handleKeyPress('BACKSPACE')
      } else if (/^[A-Z]$/.test(key)) {
        handleKeyPress(key)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyPress, showModal])

  const handleSubmitGuess = async () => {
    if (!gameState || !gameId) return

    const guess = gameState.currentGuess.toUpperCase()

    // Validate guess length
    if (!isValidGuessLength(guess, gameState.solution)) {
      setMessage(`Word must be ${gameState.solution.length} letters`)
      setTimeout(() => setMessage(''), 2000)
      return
    }

    // Validate against English dictionary
    const isValid = await isValidEnglishWord(guess)
    if (!isValid) {
      setMessage('Not in word list')
      setTimeout(() => setMessage(''), 2000)
      return
    }

    // Add guess to list
    const newGuesses = [...gameState.guesses, guess]
    const isCorrect = guess === gameState.solution
    const isLastAttempt = newGuesses.length >= gameState.maxAttempts
    
    let newStatus: 'playing' | 'won' | 'lost' = 'playing'
    if (isCorrect) {
      newStatus = 'won'
    } else if (isLastAttempt) {
      newStatus = 'lost'
    }

    const newState: GameState = {
      ...gameState,
      guesses: newGuesses,
      currentGuess: '',
      status: newStatus,
    }

    setGameState(newState)
    saveGameState(gameId, newState)

    // Show modal after animation completes
    if (newStatus !== 'playing') {
      setTimeout(() => setShowModal(true), 1500)
    }
  }

  const handlePlayAgain = () => {
    if (!gameId || !gameData) return
    
    const newState = initializeGameState(gameData.word)
    setGameState(newState)
    saveGameState(gameId, newState)
    setShowModal(false)
  }

  const handleCreateNew = () => {
    navigate('/create')
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="text-6xl mb-4">⏰</div>
          <h1 className="text-3xl font-bold text-red-400">Game Expired</h1>
          <p className="text-xl text-gray-300">{error}</p>
          <div className="space-y-3">
            <Link
              to="/create"
              className="block bg-wordle-green hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Create New Game
            </Link>
            <Link
              to="/"
              className="block bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!gameState || !gameData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  const keyboardState = getKeyboardState(gameState.guesses, gameState.solution)

  return (
    <div className="min-h-screen flex flex-col py-4 px-4">
      <div className="max-w-lg w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Custom Wordle</h1>
          <div className="flex justify-center items-center gap-4 text-sm text-gray-400">
            <span>
              {gameState.guesses.length}/{gameState.maxAttempts} attempts
            </span>
            <span>•</span>
            <span>⏱️ {getTimeRemaining(gameData.createdAt)} left</span>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="text-center mb-4">
            <div className="inline-block bg-red-900/50 text-red-200 px-4 py-2 rounded-lg">
              {message}
            </div>
          </div>
        )}

        {/* Game Board */}
        <div className="mb-6">
          <GameBoard
            guesses={gameState.guesses}
            currentGuess={gameState.currentGuess}
            solution={gameState.solution}
            maxAttempts={gameState.maxAttempts}
            isGameOver={gameState.status !== 'playing'}
          />
        </div>

        {/* Keyboard */}
        <Keyboard
          onKeyPress={handleKeyPress}
          keyStates={keyboardState}
          disabled={gameState.status !== 'playing'}
        />

        {/* Back to Home Link */}
        <div className="text-center mt-6">
          <Link to="/" className="text-gray-400 hover:text-white text-sm">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Stats Modal */}
      <StatsModal
        isOpen={showModal}
        won={gameState.status === 'won'}
        guesses={gameState.guesses}
        solution={gameState.solution}
        onPlayAgain={handlePlayAgain}
        onCreateNew={handleCreateNew}
      />
    </div>
  )
}

export default GamePage

