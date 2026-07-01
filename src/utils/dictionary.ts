/**
 * Dictionary utility for validating English words
 * Uses a lazy-loaded word list from public/data/words.json
 */

let wordSet: Set<string> | null = null
let loadingPromise: Promise<void> | null = null

/**
 * Load the dictionary from the JSON file
 * This is called automatically by validation functions
 */
export async function loadDictionary(): Promise<void> {
  // If already loaded, return immediately
  if (wordSet) return
  
  // If currently loading, wait for that to complete
  if (loadingPromise) return loadingPromise
  
  // Start loading
  loadingPromise = (async () => {
    try {
      const response = await fetch('/data/words.json')
      if (!response.ok) {
        throw new Error('Failed to load dictionary')
      }
      const words: string[] = await response.json()
      wordSet = new Set(words)
      console.log(`Dictionary loaded: ${wordSet.size} words`)
    } catch (error) {
      console.error('Error loading dictionary:', error)
      // Create empty set so validation falls back to allowing any word
      wordSet = new Set()
    } finally {
      loadingPromise = null
    }
  })()
  
  return loadingPromise
}

/**
 * Check if a word is valid according to the dictionary
 * Will automatically load the dictionary if not already loaded
 */
export async function isValidEnglishWord(word: string): Promise<boolean> {
  await loadDictionary()
  
  // If dictionary failed to load, allow any word (fallback behavior)
  if (!wordSet || wordSet.size === 0) {
    console.warn('Dictionary not loaded, skipping validation')
    return true
  }
  
  return wordSet.has(word.toUpperCase())
}

/**
 * Check if the dictionary is loaded
 */
export function isDictionaryLoaded(): boolean {
  return wordSet !== null && wordSet.size > 0
}

/**
 * Get the number of words in the dictionary
 */
export function getWordCount(): number {
  return wordSet?.size ?? 0
}

