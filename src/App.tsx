import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateGame from './pages/CreateGame'
import GamePage from './pages/GamePage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-wordle-bg text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateGame />} />
          <Route path="/play/:gameId" element={<GamePage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

