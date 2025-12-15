import './index.css'

const WinOrLoseCard = props => {
  const {score = 0, isWon, togglePlayAgain} = props

  const gameStatus = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? 'Best Score' : 'Score'

  const winOrLossUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  return (
    <div className="win-or-loss-card">
      <div className="details-section">
        <h1 className="game-status">{gameStatus}</h1>
        <p className="current-score-label">{scoreLabel} </p>
        <p className="current-score-value">{score}/12</p>
        <button
          type="button"
          className="play-again-button"
          onClick={togglePlayAgain}
        >
          Play Again
        </button>
      </div>
      <div className="image-section">
        <img
          src={winOrLossUrl}
          className="win-or-lose-image"
          alt="win or lose"
        />
      </div>
    </div>
  )
}

export default WinOrLoseCard
