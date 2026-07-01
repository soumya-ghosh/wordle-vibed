import { GameState } from '../types/game'

const STORAGE_PREFIX = 'wordle_game_'

export function saveGameState(gameId: string, state: GameState): void {
  try {
    localStorage.setItem(
      `${STORAGE_PREFIX}${gameId}`,
      JSON.stringify(state)
    )
  } catch (error) {
    console.error('Failed to save game state:', error)
  }
}

export function loadGameState(gameId: string): GameState | null {
  try {
    const data = localStorage.getItem(`${STORAGE_PREFIX}${gameId}`)
    if (!data) return null
    return JSON.parse(data) as GameState
  } catch (error) {
    console.error('Failed to load game state:', error)
    return null
  }
}

export function clearGameState(gameId: string): void {
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}${gameId}`)
  } catch (error) {
    console.error('Failed to clear game state:', error)
  }
}

export function initializeGameState(solution: string): GameState {
  return {
    guesses: [],
    currentGuess: '',
    status: 'playing',
    solution: solution.toUpperCase(),
    maxAttempts: 6
  }
}

