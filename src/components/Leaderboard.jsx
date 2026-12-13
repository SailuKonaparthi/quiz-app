export default function Leaderboard({ scores, onBack }) {
  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">🏆 Leaderboard</h3>

      <div className="card shadow-sm">
        <table className="table mb-0">
          <thead className="table-dark">
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Quiz</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {scores.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  No scores yet. Play a quiz!
                </td>
              </tr>
            )}

            {scores.map((s, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.quiz}</td>
                <td>{s.score} / {s.total}</td>
                <td>{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-center mt-3">
        <button className="btn btn-primary" onClick={onBack}>
          Back to Home
        </button>
      </div>
    </div>
  );
}