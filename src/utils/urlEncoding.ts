import { GameData } from '../types/game'

export function encodeGameData(word: string): string {
  const data: GameData = {
    word: word.toUpperCase(),
    createdAt: Date.now()
  }
  return btoa(JSON.stringify(data))
}

export function decodeGameData(gameId: string): GameData | null {
  try {
    const decoded = JSON.parse(atob(gameId)) as GameData
    
    // Validate 24hr expiry
    const twentyFourHours = 24 * 60 * 60 * 1000
    if (Date.now() - decoded.createdAt > twentyFourHours) {
      return null // Expired
    }
    
    // Validate data structure
    if (!decoded.word || typeof decoded.word !== 'string' || !decoded.createdAt) {
      return null
    }
    
    return decoded
  } catch {
    return null
  }
}

export function getTimeRemaining(createdAt: number): string {
  const twentyFourHours = 24 * 60 * 60 * 1000
  const elapsed = Date.now() - createdAt
  const remaining = twentyFourHours - elapsed
  
  if (remaining <= 0) return '0h 0m'
  
  const hours = Math.floor(remaining / (60 * 60 * 1000))
  const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000))
  
  return `${hours}h ${minutes}m`
}

