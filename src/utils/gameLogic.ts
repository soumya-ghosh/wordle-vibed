import { KeyState, TileResult } from '../types/game'

/**
 * Check a guess against the solution and return the state of each tile
 * Handles letter frequency correctly (e.g., if solution has 1 'E' but guess has 2 'E's, only 1 gets colored)
 */
export function checkGuess(guess: string, solution: string): TileResult[] {
  const guessUpper = guess.toUpperCase()
  const solutionUpper = solution.toUpperCase()
  const result: TileResult[] = []
  
  // Track which letters in the solution have been matched
  const solutionLetters = solutionUpper.split('')
  const matched = new Array(solutionLetters.length).fill(false)
  
  // First pass: mark correct positions (green)
  for (let i = 0; i < guessUpper.length; i++) {
    if (guessUpper[i] === solutionUpper[i]) {
      result[i] = { letter: guessUpper[i], state: 'correct' }
      matched[i] = true
    } else {
      result[i] = { letter: guessUpper[i], state: 'absent' }
    }
  }
  
  // Second pass: mark present letters (yellow)
  for (let i = 0; i < guessUpper.length; i++) {
    if (result[i].state === 'correct') continue
    
    // Find if this letter exists elsewhere in solution (and hasn't been matched yet)
    const letterIndex = solutionLetters.findIndex(
      (letter, idx) => letter === guessUpper[i] && !matched[idx]
    )
    
    if (letterIndex !== -1) {
      result[i].state = 'present'
      matched[letterIndex] = true
    }
  }
  
  return result
}

/**
 * Get the keyboard state based on all guesses made so far
 * Priority: correct > present > absent > unused
 */
export function getKeyboardState(
  guesses: string[],
  solution: string
): Map<string, KeyState> {
  const keyStates = new Map<string, KeyState>()
  
  for (const guess of guesses) {
    const result = checkGuess(guess, solution)
    
    for (const { letter, state } of result) {
      const currentState = keyStates.get(letter) || 'unused'
      
      // Update state with priority: correct > present > absent > unused
      if (state === 'correct') {
        keyStates.set(letter, 'correct')
      } else if (state === 'present' && currentState !== 'correct') {
        keyStates.set(letter, 'present')
      } else if (state === 'absent' && currentState === 'unused') {
        keyStates.set(letter, 'absent')
      }
    }
  }
  
  return keyStates
}

/**
 * Check if a word is valid (only alphabetic characters)
 */
export function isValidWord(word: string): boolean {
  return /^[A-Za-z]+$/.test(word)
}

/**
 * Check if guess length matches solution length
 */
export function isValidGuessLength(guess: string, solution: string): boolean {
  return guess.length === solution.length
}

/**
 * Convert game result to shareable emoji format
 */
export function generateShareText(
  guesses: string[],
  solution: string,
  won: boolean
): string {
  const attempts = won ? guesses.length : 'X'
  const maxAttempts = 6
  
  let text = `Wordle ${attempts}/${maxAttempts}\n\n`
  
  for (const guess of guesses) {
    const result = checkGuess(guess, solution)
    const row = result
      .map(({ state }) => {
        if (state === 'correct') return '🟩'
        if (state === 'present') return '🟨'
        return '⬜'
      })
      .join('')
    text += row + '\n'
  }
  
  return text
}

