import { useState } from 'react'
import { Link } from 'react-router-dom'
import { encodeGameData } from '../utils/urlEncoding'
import { isValidWord } from '../utils/gameLogic'
import { isValidEnglishWord } from '../utils/dictionary'

function CreateGame() {
  const [word, setWord] = useState('')
  const [gameUrl, setGameUrl] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [isValidating, setIsValidating] = useState(false)

  const handleWordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase()
    setWord(value)
    setError('')
    setGameUrl('')
    setCopied(false)
  }

  const validateAndCreateGame = async () => {
    // Reset states
    setError('')
    setGameUrl('')
    setCopied(false)
    setIsValidating(true)

    try {
      // Validate length
      if (word.length < 4 || word.length > 12) {
        setError('Word must be between 4 and 12 letters')
        return
      }

      // Validate alphabetic characters only
      if (!isValidWord(word)) {
        setError('Word must contain only letters')
        return
      }

      // Validate against English dictionary
      const isValid = await isValidEnglishWord(word)
      if (!isValid) {
        setError('Please enter a valid English word')
        return
      }

      // Generate game URL
      const gameId = encodeGameData(word)
      const baseUrl = window.location.origin
      const url = `${baseUrl}/play/${gameId}`
      setGameUrl(url)
    } finally {
      setIsValidating(false)
    }
  }

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(gameUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      validateAndCreateGame()
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="text-gray-400 hover:text-white mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Create Custom Wordle
          </h1>
          <p className="text-gray-300">
            Enter a word (4-12 letters) to create a shareable puzzle
          </p>
        </div>

        <div className="bg-wordle-dark-gray rounded-lg p-8 space-y-6">
          <div>
            <label htmlFor="word-input" className="block text-lg font-semibold mb-2">
              Your Secret Word
            </label>
            <input
              id="word-input"
              type="text"
              value={word}
              onChange={handleWordChange}
              onKeyPress={handleKeyPress}
              placeholder="Enter word..."
              maxLength={12}
              className="w-full px-4 py-3 bg-wordle-bg border-2 border-gray-600 rounded-lg text-white text-xl font-bold uppercase focus:border-wordle-green focus:outline-none transition-colors"
              autoFocus
            />
            <p className="mt-2 text-sm text-gray-400">
              {word.length > 0 && `${word.length} letters`}
              {word.length > 0 && word.length >= 4 && word.length <= 12 && ' ✓'}
            </p>
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-500 rounded-lg p-4 text-red-200">
              {error}
            </div>
          )}

          <button
            onClick={validateAndCreateGame}
            disabled={word.length === 0 || isValidating}
            className="w-full bg-wordle-green hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold text-xl px-6 py-4 rounded-lg transition-colors duration-200"
          >
            {isValidating ? 'Validating...' : 'Generate Puzzle'}
          </button>

          {gameUrl && (
            <div className="space-y-4 pt-4 border-t border-gray-600">
              <div>
                <label className="block text-lg font-semibold mb-2 text-wordle-green">
                  🎉 Puzzle Created!
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={gameUrl}
                    readOnly
                    className="flex-1 px-4 py-3 bg-wordle-bg border border-gray-600 rounded-lg text-gray-300 text-sm"
                    onClick={(e) => e.currentTarget.select()}
                  />
                  <button
                    onClick={handleCopyUrl}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-400">
                  Share this URL with your friends. Valid for 24 hours.
                </p>
              </div>

              <Link
                to={`/play/${encodeGameData(word)}`}
                className="block w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold text-center px-6 py-3 rounded-lg transition-colors"
              >
                Test Puzzle
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CreateGame

