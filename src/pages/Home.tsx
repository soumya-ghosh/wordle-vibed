import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Custom Wordle
        </h1>
        
        <p className="text-xl text-gray-300 mb-8">
          Create your own Wordle puzzle and share it with friends!
        </p>
        
        <div className="bg-wordle-dark-gray rounded-lg p-8 text-left space-y-4">
          <h2 className="text-2xl font-semibold mb-4">How to Play</h2>
          
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <span className="text-wordle-green mr-2">•</span>
              <span>Create a custom word (4-12 letters) and share the URL with friends</span>
            </li>
            <li className="flex items-start">
              <span className="text-wordle-yellow mr-2">•</span>
              <span>Guess the word in 6 tries</span>
            </li>
            <li className="flex items-start">
              <span className="text-wordle-green mr-2">•</span>
              <span>Each guess must be a valid word of the correct length</span>
            </li>
            <li className="flex items-start">
              <span className="text-wordle-green mr-2">•</span>
              <span>Green = correct letter in correct position</span>
            </li>
            <li className="flex items-start">
              <span className="text-wordle-yellow mr-2">•</span>
              <span>Yellow = correct letter in wrong position</span>
            </li>
            <li className="flex items-start">
              <span className="text-gray-500 mr-2">•</span>
              <span>Gray = letter not in the word</span>
            </li>
          </ul>
          
          <div className="mt-6 pt-6 border-t border-gray-600">
            <p className="text-sm text-gray-400">
              ⏱️ Each puzzle is active for 24 hours from creation
            </p>
          </div>
        </div>
        
        <Link
          to="/create"
          className="inline-block bg-wordle-green hover:bg-green-600 text-white font-bold text-xl px-12 py-4 rounded-lg transition-colors duration-200"
        >
          Create Your Wordle
        </Link>
      </div>
    </div>
  )
}

export default Home

