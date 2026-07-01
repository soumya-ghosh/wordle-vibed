import { KeyState } from '../types/game'
import clsx from 'clsx'

interface KeyboardProps {
  onKeyPress: (key: string) => void
  keyStates: Map<string, KeyState>
  disabled?: boolean
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
]

function Keyboard({ onKeyPress, keyStates, disabled = false }: KeyboardProps) {
  const getKeyClass = (key: string) => {
    const state = keyStates.get(key) || 'unused'
    
    return clsx(
      'font-bold rounded px-2 py-3 md:px-3 md:py-4 transition-all duration-100 active:scale-95',
      {
        'bg-gray-500 hover:bg-gray-600 text-white': state === 'unused',
        'bg-wordle-gray text-white': state === 'absent',
        'bg-wordle-yellow hover:bg-yellow-600 text-white': state === 'present',
        'bg-wordle-green hover:bg-green-600 text-white': state === 'correct',
        'opacity-50 cursor-not-allowed': disabled,
        'cursor-pointer': !disabled,
        'text-xs md:text-sm': key.length > 1, // Special keys (ENTER, BACKSPACE)
        'text-sm md:text-base': key.length === 1, // Regular letter keys
      }
    )
  }

  const handleClick = (key: string) => {
    if (!disabled) {
      onKeyPress(key)
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto space-y-2">
      {KEYBOARD_ROWS.map((row, i) => (
        <div key={i} className="flex gap-1 md:gap-1.5 justify-center">
          {row.map((key) => (
            <button
              key={key}
              onClick={() => handleClick(key)}
              disabled={disabled}
              className={getKeyClass(key)}
              style={{
                minWidth: key.length > 1 ? '65px' : '40px',
              }}
            >
              {key === 'BACKSPACE' ? '⌫' : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Keyboard

