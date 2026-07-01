---
name: Wordle Clone - Pure Static Site
overview: ""
todos:
  - id: f2242f59-8466-435a-97c8-4687d3b0926e
    content: Initialize Vite + React + TypeScript project with dependencies
    status: pending
  - id: 67c859f5-ed9c-431d-8cc7-ded668279e4e
    content: Implement URL encoding/decoding with 24hr expiration validation
    status: pending
  - id: ef24d699-6439-45f5-9936-5a9d98bf875f
    content: Build core game logic (guess checking, keyboard state)
    status: pending
  - id: 5ce7894b-4bb2-4e08-913a-b168741cd1a1
    content: Build Create Game page with input validation and URL generation
    status: pending
  - id: aba98a1e-d261-472a-a127-12bafcf6b4d6
    content: Implement GameBoard component with tile grid and animations
    status: pending
  - id: 340cf412-83fa-4bf3-9a38-e232aa81ca9f
    content: Create interactive Keyboard component with color states
    status: pending
  - id: 4a913a3e-8669-4682-9a92-7da267dbe103
    content: Build Game page with state management and localStorage
    status: pending
  - id: dbaab2fc-de03-4f76-9cbc-79376566a95b
    content: Create Stats/Congratulations modal with share functionality
    status: pending
  - id: aba8676c-ca35-43cf-b2e1-569b5bff0ac4
    content: Build Home page with instructions and CTA
    status: pending
  - id: b7f3213d-54d6-4884-8cde-97df8d451712
    content: Add Tailwind styling, animations, and mobile responsiveness
    status: pending
  - id: ed5ba9a2-cf20-4a94-974c-89ad96df3469
    content: Build and deploy to Vercel with SPA configuration
    status: pending
---

# Wordle Clone - Pure Static Site

## Tech Stack

**Frontend Framework:** React 18 with TypeScript

**Build Tool:** Vite 5

**Styling:** TailwindCSS 3

**Routing:** React Router 6

**Deployment:** Vercel (or Netlify as alternative)

## Architecture

### URL Structure

- Create page: `/create`
- Game page: `/play/:gameId` where `gameId` = base64(JSON.stringify({word, createdAt}))`
- Home page: `/` with instructions

### Data Flow

1. User creates word → encode word + timestamp → generate shareable URL
2. Friend opens URL → decode gameId → validate 24hr expiry → load game
3. Game state (guesses, keyboard state) stored in `localStorage` keyed by gameId
4. On win/lose → show stats modal with guess progression (colored blocks)

### Key Components

- `CreateGame.tsx` - Word input form with validation (4-12 letters, alpha only)
- `GameBoard.tsx` - Grid of tiles showing guesses
- `Keyboard.tsx` - Interactive keyboard with color states (unused/wrong/misplaced/correct)
- `StatsModal.tsx` - Congratulations screen with colored progression
- `utils/gameLogic.ts` - Core game logic (guess validation, color assignments)
- `utils/urlEncoding.ts` - Encode/decode game data in URL

## Implementation Steps

### 1. Project Setup

- Initialize Vite + React + TypeScript project
- Install dependencies: `react-router-dom`, `tailwindcss`, `clsx`
- Configure Tailwind with custom colors (green: #6aaa64, yellow: #c9b458, gray: #787c7e)
- Setup basic routing structure

### 2. URL Encoding/Decoding

**[utils/urlEncoding.ts](utils/urlEncoding.ts)**

```typescript
interface GameData {
  word: string;
  createdAt: number;
}

export function encodeGameData(word: string): string {
  const data: GameData = { word: word.toUpperCase(), createdAt: Date.now() };
  return btoa(JSON.stringify(data));
}

export function decodeGameData(gameId: string): GameData | null {
  try {
    const decoded = JSON.parse(atob(gameId));
    // Validate 24hr expiry
    if (Date.now() - decoded.createdAt > 24 * 60 * 60 * 1000) {
      return null; // Expired
    }
    return decoded;
  } catch {
    return null;
  }
}
```

### 3. Game Logic

**[utils/gameLogic.ts](utils/gameLogic.ts)**

- `checkGuess(guess: string, solution: string)` → returns array of tile states ('correct' | 'present' | 'absent')
- Handle letter frequency correctly (e.g., if solution has 1 'E' but guess has 2 'E's, only 1 gets colored)
- `getKeyboardState(guesses)` → aggregate letter states for keyboard display
- Max attempts = word.length + 1 (4-letter = 5 tries, 5-letter = 6 tries, etc.)

### 4. Create Game Page

**[pages/CreateGame.tsx](pages/CreateGame.tsx)**

- Input field with validation (4-12 chars, letters only)
- Real-time validation feedback
- Generate button creates encoded URL
- Copy-to-clipboard functionality
- Display shareable link: `{baseUrl}/play/{gameId}`

### 5. Game Board Component

**[components/GameBoard.tsx](components/GameBoard.tsx)**

- Dynamic grid based on word length (rows = word.length + 1, cols = word.length)
- Tile flip animation on guess submission
- Color states: gray (default), green (correct), yellow (present), dark gray (absent)
- Current row highlights for active input

### 6. Keyboard Component

**[components/Keyboard.tsx](components/Keyboard.tsx)**

- Standard QWERTY layout: ['Q','W','E'...], ['A','S','D'...], ['ENTER','Z','X'...,'BACKSPACE']
- Click handlers and actual keyboard event listeners
- Color coding: gray (unused), dark gray (absent), yellow (present), green (correct)
- Responsive sizing for mobile

### 7. Game Page Logic

**[pages/GamePage.tsx](pages/GamePage.tsx)**

- Decode gameId from URL params
- Show error if expired/invalid
- Load game state from localStorage or initialize new
- Handle guess submission (enter key / on-screen button)
- Track: guesses array, current guess, game status (playing/won/lost)
- Save state to localStorage after each guess
- Show StatsModal on win/loss

### 8. Stats/Congratulations Modal

**[components/StatsModal.tsx](components/StatsModal.tsx)**

- Show success/failure message
- Display guess progression as colored emoji blocks (🟩🟨⬜)
- "Share Results" button copies progression to clipboard (like real Wordle)
- Format: `Wordle {attempts}/{maxAttempts}\n\n🟩🟨⬜⬜⬜\n...`
- Play Again / Create New buttons

### 9. Home Page

**[pages/Home.tsx](pages/Home.tsx)**

- Welcome message + game instructions
- "Create Your Wordle" CTA button
- Explain 24hr expiration

### 10. Styling & Polish

- Smooth tile flip animations (CSS transforms)
- Keyboard press animations (scale + brightness)
- Mobile-responsive design (especially keyboard size)
- Loading states, error boundaries
- Dark mode color palette throughout

### 11. Deployment

- Build: `npm run build` (outputs to `dist/`)
- Deploy to Vercel: `vercel --prod` or connect GitHub repo
- Configure SPA fallback (redirect all routes to index.html)
- Test shareable URLs work correctly

## File Structure

```
wordle/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── GameBoard.tsx
│   │   ├── Keyboard.tsx
│   │   ├── StatsModal.tsx
│   │   └── Tile.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── CreateGame.tsx
│   │   └── GamePage.tsx
│   ├── utils/
│   │   ├── gameLogic.ts
│   │   ├── urlEncoding.ts
│   │   └── localStorage.ts
│   ├── types/
│   │   └── game.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Testing Checklist

- Create games with 4, 6, 8, 12 letter words
- Verify 24hr expiration works
- Test letter frequency edge cases (e.g., "SPEED" guess for "ERASE")
- Keyboard state updates correctly
- localStorage persists across page refreshes
- Share functionality copies correct format
- Mobile responsive on various screen sizes
- URLs work when shared (test in incognito)