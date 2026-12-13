import { quizzes } from '../data/questions';

export default function Home({ user, setUser, onStart, onShowLeaderboard }) {
  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left - Login / Name */}
        <div className="col-md-4">
          <div className="card shadow-sm p-4">
            <h4>👋 Welcome</h4>
            <p className="text-muted">Enter your name to start</p>
            <input
              className="form-control mb-3"
              placeholder="Enter your name"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
            <button className="btn btn-outline-primary w-100" onClick={onShowLeaderboard}>
              🏆 View Leaderboard
            </button>
          </div>
        </div>

        {/* Right - Quiz List */}
        <div className="col-md-8">
          <h4>Choose a Quiz</h4>
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card" onClick={() => onStart(quiz.id)}>
              <div>
                <span style={{ fontSize: '28px' }}>{quiz.icon}</span>
                <strong className="ms-2">{quiz.title}</strong>
                <div className="text-muted small">{quiz.desc}</div>
              </div>
              <button className="btn btn-primary btn-sm">Start →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}