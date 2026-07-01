# Dictionary Implementation

This document explains how the dictionary validation works in the Wordle clone.

## Overview

The app uses a static word list from [dwyl/english-words](https://github.com/dwyl/english-words) filtered to words between 4-12 characters in length.

## Statistics

- **Total words**: 285,549
- **Word length range**: 4-12 characters
- **File size**: 3.3 MB (uncompressed), ~1 MB (gzipped by server)
- **Source**: dwyl/english-words (words_alpha.txt)

## How It Works

### Lazy Loading

The dictionary is **not** loaded on initial page load. It's only loaded when:
1. A user tries to create a game
2. A user tries to submit a guess

This keeps the initial page load fast (~61 KB) while still providing validation.

### Validation Points

1. **Game Creation** (`CreateGame.tsx`):
   - Validates that the word exists in the dictionary
   - Shows "Please enter a valid English word" error if not found
   - Button shows "Validating..." while checking

2. **Guess Submission** (`GamePage.tsx`):
   - Validates each guess before submission
   - Shows "Not in word list" message if invalid
   - Message auto-dismisses after 2 seconds

### Caching

Once loaded, the dictionary is cached in memory for the entire session:
- First validation: ~500ms (loads 3.3MB file)
- Subsequent validations: <1ms (Set lookup)

### Graceful Fallback

If the dictionary fails to load (network error, etc.):
- App continues to work
- Validation is skipped
- Console warning is logged
- User can still play without restrictions

## File Structure

```
public/
└── data/
    └── words.json    # 285,549 words in JSON array format
                      # Automatically copied to dist/data/ on build

src/
└── utils/
    └── dictionary.ts # Dictionary loading and validation logic
```

## Implementation Details

### dictionary.ts

```typescript
// Key functions:
loadDictionary()           // Loads JSON, creates Set
isValidEnglishWord(word)   // Checks if word exists
isDictionaryLoaded()       // Check load status
getWordCount()             // Get total words
```

### Data Structure

The dictionary uses a `Set<string>` for O(1) lookup performance:

```typescript
const wordSet = new Set<string>([
  "AAHS",
  "AARDVARK",
  "ABANDON",
  // ... 285,546 more words
])
```

### Why Set?

- **Fast lookup**: O(1) average case
- **Memory efficient**: ~40 bytes per word
- **Simple API**: `has()` method

## Performance

### Load Time
- **First load**: 500-1500ms (depends on connection)
- **Subsequent validations**: <1ms

### Memory Usage
- **Dictionary Set**: ~11-12 MB in memory
- Loaded once per session
- Automatically garbage collected when tab closes

### Network Transfer
- **Uncompressed**: 3.3 MB
- **Gzipped**: ~1 MB (70% compression)
- **Loaded**: Only when needed (lazy)

## Updating the Dictionary

To update or change the word list:

1. **Get new word list**:
   ```bash
   curl -o /tmp/words_alpha.txt https://raw.githubusercontent.com/dwyl/english-words/master/words_alpha.txt
   ```

2. **Filter and format**:
   ```bash
   awk 'length($0) >= 4 && length($0) <= 12' /tmp/words_alpha.txt | \
   tr '[:lower:]' '[:upper:]' | \
   sort -u > /tmp/filtered_words.txt
   ```

3. **Convert to JSON**:
   ```python
   import json
   with open('/tmp/filtered_words.txt', 'r') as f:
       words = [line.strip() for line in f if line.strip()]
   with open('public/data/words.json', 'w') as f:
       json.dump(words, f)
   ```

4. **Rebuild**:
   ```bash
   npm run build
   ```

## Customization Options

### Use a Different Word List

Replace `public/data/words.json` with any JSON array of words:

```json
["WORD1", "WORD2", "WORD3", ...]
```

### Change Word Length Range

Update the filter command:
```bash
awk 'length($0) >= MIN && length($0) <= MAX' words.txt
```

### Use Multiple Lists

Modify `dictionary.ts` to load multiple files:

```typescript
const [commonWords, rareWords] = await Promise.all([
  fetch('/data/common.json'),
  fetch('/data/rare.json')
])
```

## Alternative Approaches

### Smaller Dictionary

For faster loading, use common words only:
- **Wordle official**: ~12,972 valid guesses (~100 KB)
- **Top 10k words**: ~8,000 4-12 letter words (~60 KB)

### API-based Validation

Replace file loading with API calls:
```typescript
const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
const isValid = response.ok
```

**Pros**: No bundle size increase  
**Cons**: Requires network, slower, rate limits

### IndexedDB Storage

Store dictionary in IndexedDB for persistence:
```typescript
// Store once, use forever
const db = await openDB('wordle-dict')
await db.put('words', wordArray)
```

**Pros**: Only download once ever  
**Cons**: More complex, async overhead

## Testing

Test dictionary validation:

```bash
# Start dev server
npm run dev

# Test valid word
Open http://localhost:5173/create
Enter: HELLO
Result: Should create game

# Test invalid word
Enter: XYZABC
Result: Should show "Please enter a valid English word"

# Test in game
Open a game
Type: TESTS (valid)
Result: Should accept
Type: ZZZZZ (invalid)
Result: Should show "Not in word list"
```

## Troubleshooting

### Dictionary not loading

Check browser console for errors:
```
Dictionary loaded: 285549 words  ← Success
Error loading dictionary: ...    ← Failure
```

### File not found (404)

Ensure `public/data/words.json` exists and was copied to `dist/data/words.json` during build.

### Validation too slow

The first validation takes longer (loads file). Subsequent validations are instant.

### Memory issues on mobile

Consider using a smaller word list (~50-100k words) for mobile devices.

## License

The dictionary (dwyl/english-words) is released under the Unlicense (public domain).

