import { TileState } from '../types/game'
import clsx from 'clsx'

interface TileProps {
  letter: string
  state: TileState
  animate?: boolean
  delay?: number
}

function Tile({ letter, state, animate = false, delay = 0 }: TileProps) {
  return (
    <div
      className={clsx(
        'w-14 h-14 md:w-16 md:h-16 border-2 flex items-center justify-center text-2xl md:text-3xl font-bold uppercase transition-all duration-200',
        {
          'border-gray-600 bg-wordle-tile-bg': state === 'empty',
          'border-gray-500 bg-wordle-dark-gray': state === 'filled',
          'border-wordle-green bg-wordle-green': state === 'correct',
          'border-wordle-yellow bg-wordle-yellow': state === 'present',
          'border-wordle-gray bg-wordle-gray': state === 'absent',
          'animate-flip': animate,
        }
      )}
      style={{
        animationDelay: animate ? `${delay}ms` : undefined,
      }}
    >
      {letter}
    </div>
  )
}

export default Tile

