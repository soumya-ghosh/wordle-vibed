export type TileState = 'empty' | 'filled' | 'correct' | 'present' | 'absent'

export type KeyState = 'unused' | 'absent' | 'present' | 'correct'

export interface GameData {
  word: string
  createdAt: number
}

export interface GameState {
  guesses: string[]
  currentGuess: string
  status: 'playing' | 'won' | 'lost'
  solution: string
  maxAttempts: number
}

export interface TileResult {
  letter: string
  state: TileState
}

