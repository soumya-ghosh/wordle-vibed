import { TileState } from '../types/game'
import Tile from './Tile'
import { checkGuess } from '../utils/gameLogic'

interface GameBoardProps {
  guesses: string[]
  currentGuess: string
  solution: string
  maxAttempts: number
  isGameOver: boolean
}

function GameBoard({ guesses, currentGuess, solution, maxAttempts, isGameOver }: GameBoardProps) {
  const wordLength = solution.length
  
  // Create rows for the game board
  const rows = []
  
  // Add completed guesses
  for (let i = 0; i < guesses.length; i++) {
    const guess = guesses[i]
    const result = checkGuess(guess, solution)
    
    rows.push(
      <div key={`guess-${i}`} className="flex gap-1.5 md:gap-2 justify-center">
        {result.map((tile, j) => (
          <Tile
            key={j}
            letter={tile.letter}
            state={tile.state}
            animate={i === guesses.length - 1}
            delay={j * 150}
          />
        ))}
      </div>
    )
  }
  
  // Add current guess row (if game is not over)
  if (!isGameOver && guesses.length < maxAttempts) {
    const currentRow = []
    for (let i = 0; i < wordLength; i++) {
      const letter = currentGuess[i] || ''
      const state: TileState = letter ? 'filled' : 'empty'
      currentRow.push(<Tile key={i} letter={letter} state={state} />)
    }
    
    rows.push(
      <div key="current" className="flex gap-1.5 md:gap-2 justify-center">
        {currentRow}
      </div>
    )
  }
  
  // Add empty rows
  const emptyRowsCount = maxAttempts - rows.length
  for (let i = 0; i < emptyRowsCount; i++) {
    const emptyRow = []
    for (let j = 0; j < wordLength; j++) {
      emptyRow.push(<Tile key={j} letter="" state="empty" />)
    }
    
    rows.push(
      <div key={`empty-${i}`} className="flex gap-1.5 md:gap-2 justify-center">
        {emptyRow}
      </div>
    )
  }
  
  return (
    <div className="space-y-1.5 md:space-y-2 mb-6">
      {rows}
    </div>
  )
}

export default GameBoard

