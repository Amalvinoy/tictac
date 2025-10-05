import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })
  const [gameCount, setGameCount] = useState(0)
  const [winner, setWinner] = useState(null)
  const [winningLine, setWinningLine] = useState([])
  const [gameMode, setGameMode] = useState('player') // 'player' or 'computer'

  // Load scores from localStorage on component mount
  useEffect(() => {
    const savedScores = localStorage.getItem('ticTacToeScores')
    if (savedScores) {
      setScores(JSON.parse(savedScores))
    }
    const savedGameCount = localStorage.getItem('ticTacToeGameCount')
    if (savedGameCount) {
      setGameCount(parseInt(savedGameCount))
    }
  }, [])

  // Save scores to localStorage whenever scores change
  useEffect(() => {
    localStorage.setItem('ticTacToeScores', JSON.stringify(scores))
    localStorage.setItem('ticTacToeGameCount', gameCount.toString())
  }, [scores, gameCount])

  // Check for winner whenever board changes
  useEffect(() => {
    const result = calculateWinner(board)
    if (result) {
      setWinner(result.winner)
      setWinningLine(result.line)
      updateScores(result.winner)
    } else if (board.every(square => square !== null)) {
      setWinner('draw')
      updateScores('draw')
    }
  }, [board])

  // Computer move (simple AI)
  useEffect(() => {
    if (gameMode === 'computer' && !isXNext && !winner && board.some(square => square === null)) {
      const timer = setTimeout(() => {
        makeComputerMove()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [isXNext, gameMode, winner, board])

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ]

    for (let line of lines) {
      const [a, b, c] = line
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line }
      }
    }
    return null
  }

  const makeComputerMove = () => {
    const availableMoves = board.map((square, index) => square === null ? index : null).filter(val => val !== null)
    
    // Simple AI: Try to win, then block, then random
    const computerMove = getBestMove(board, 'O') ?? 
                        getBestMove(board, 'X') ?? 
                        availableMoves[Math.floor(Math.random() * availableMoves.length)]
    
    if (computerMove !== undefined) {
      handleClick(computerMove)
    }
  }

  const getBestMove = (squares, player) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ]

    for (let line of lines) {
      const [a, b, c] = line
      const lineValues = [squares[a], squares[b], squares[c]]
      const playerCount = lineValues.filter(val => val === player).length
      const emptyCount = lineValues.filter(val => val === null).length
      
      if (playerCount === 2 && emptyCount === 1) {
        return line.find(index => squares[index] === null)
      }
    }
    return null
  }

  const updateScores = (gameWinner) => {
    setGameCount(prev => prev + 1)
    setScores(prev => ({
      ...prev,
      [gameWinner === 'draw' ? 'draws' : gameWinner]: prev[gameWinner === 'draw' ? 'draws' : gameWinner] + 1
    }))
  }

  const handleClick = (index) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    setBoard(newBoard)
    setIsXNext(!isXNext)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setWinner(null)
    setWinningLine([])
  }

  const resetAllStats = () => {
    setScores({ X: 0, O: 0, draws: 0 })
    setGameCount(0)
    localStorage.removeItem('ticTacToeScores')
    localStorage.removeItem('ticTacToeGameCount')
  }

  const renderSquare = (index) => {
    const isWinningSquare = winningLine.includes(index)
    return (
      <button
        key={index}
        className={`square ${isWinningSquare ? 'winning' : ''} ${board[index] ? 'filled' : ''}`}
        onClick={() => handleClick(index)}
        disabled={!!winner}
      >
        {board[index]}
      </button>
    )
  }

  const getStatus = () => {
    if (winner === 'draw') return "🤝 It's a Draw!"
    if (winner) return `🎉 Player ${winner} Wins!`
    if (gameMode === 'computer' && !isXNext) return "🤖 Computer is thinking..."
    return `Next player: ${isXNext ? 'X' : 'O'}`
  }

  return (
    <div className="app">
      <div className="game-container">
        <h1 className="title">🎮 Tic-Tac-Toe</h1>
        
        <div className="game-mode-selector">
          <button 
            className={`mode-btn ${gameMode === 'player' ? 'active' : ''}`}
            onClick={() => { setGameMode('player'); resetGame(); }}
          >
            👥 2 Players
          </button>
          <button 
            className={`mode-btn ${gameMode === 'computer' ? 'active' : ''}`}
            onClick={() => { setGameMode('computer'); resetGame(); }}
          >
            🤖 vs Computer
          </button>
        </div>

        <div className="game-info">
          <div className="status">{getStatus()}</div>
          <div className="scores">
            <div className="score-item">
              <span className="score-label">Player X:</span>
              <span className="score-value">{scores.X}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Player O:</span>
              <span className="score-value">{scores.O}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Draws:</span>
              <span className="score-value">{scores.draws}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Games:</span>
              <span className="score-value">{gameCount}</span>
            </div>
          </div>
        </div>

        <div className="board">
          {Array(9).fill(null).map((_, index) => renderSquare(index))}
        </div>

        <div className="controls">
          <button className="control-btn reset" onClick={resetGame}>
            🔄 New Game
          </button>
          <button className="control-btn clear" onClick={resetAllStats}>
            🗑️ Clear Stats
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
