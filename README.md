# Custom Wordle Clone

A lightweight, pure static Wordle clone where users can create custom word puzzles (4-12 letters) and share them with friends via URL.

## Features

- 🎮 Create custom Wordle puzzles with 4-12 letter words
- 🔗 Share games via URL (no backend required)
- ⏱️ 24-hour expiration for each puzzle
- 💾 Game progress saved in localStorage
- 📱 Fully responsive mobile design
- 🎨 Authentic Wordle UI with animations
- 📋 Share results as colored emoji blocks
- ⌨️ Physical keyboard and on-screen keyboard support
- 📖 Dictionary validation (~285k English words, 4-12 letters)

## Tech Stack

- **React 18** with TypeScript
- **Vite 5** - Build tool
- **TailwindCSS 3** - Styling
- **React Router 6** - Client-side routing
- 100% static - No backend needed!

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop).

## How It Works

### URL Encoding
- Words are encoded with creation timestamp into base64 in the URL
- No server database required
- Format: `/play/{base64(JSON.stringify({word, createdAt}))}`

### 24-Hour Expiration
- Timestamp validated client-side
- Games automatically expire after 24 hours

### Game State
- Stored in browser's localStorage
- Persists across page refreshes
- Keyed by gameId to support multiple concurrent games

### Dictionary Validation
- 285,549 English words (4-12 letters) from dwyl/english-words
- Words validated on game creation and guess submission
- Dictionary lazy-loaded on first use (~3.3MB, loaded once per session)
- Falls back gracefully if dictionary fails to load

## Game Rules

- Guess the word in 6 attempts
- Green tile = correct letter in correct position
- Yellow tile = correct letter in wrong position
- Gray tile = letter not in the word
- Share your results as colored emoji blocks

## Project Structure

```
wordle/
├── src/
│   ├── components/      # React components
│   │   ├── GameBoard.tsx
│   │   ├── Keyboard.tsx
│   │   ├── StatsModal.tsx
│   │   └── Tile.tsx
│   ├── pages/           # Page components
│   │   ├── Home.tsx
│   │   ├── CreateGame.tsx
│   │   └── GamePage.tsx
│   ├── utils/           # Utility functions
│   │   ├── gameLogic.ts
│   │   ├── urlEncoding.ts
│   │   └── localStorage.ts
│   ├── types/           # TypeScript types
│   │   └── game.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── vercel.json          # SPA routing config
```

## License

MIT

