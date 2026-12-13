export default function Result({ score, total, onViewLeaderboard, onPlayAgain }) {
  return (
    <div className="container mt-5 text-center">
      <h2>🎉 Quiz Completed!</h2>

      <div className="card p-5 shadow-sm mx-auto" style={{ maxWidth: '450px' }}>
        <h1>{score} / {total}</h1>
        <p className="text-muted">
          {score >= 7 ? "Excellent! 🏆" : score >= 4 ? "Good Job! 👍" : "Keep Practicing! 💪"}
        </p>

        <button className="btn btn-primary w-100 mb-2" onClick={onViewLeaderboard}>
          View Leaderboard
        </button>
        <button className="btn btn-outline-secondary w-100" onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  );
}