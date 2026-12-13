export default function Quiz({ quiz, questions, current, setCurrent, answers, setAnswers, time, onFinish }) {
  const mins = Math.floor(time / 60);
  const secs = time % 60;
  const score = questions.filter((q, i) => answers[i] === q.answer).length;

  return (
    <div className="container mt-4">
      {/* Top Bar */}
      <div className="d-flex justify-content-between mb-3">
        <span className="badge bg-primary">Q {current + 1} / {questions.length} - {quiz.title}</span>
        <span className="badge bg-danger">⏰ {mins}:{secs < 10 ? '0' + secs : secs}</span>
        <span className="badge bg-success">Score: {score}</span>
      </div>

      {/* Question Card */}
      <div className="card p-4 shadow-sm">
        <h5>{questions[current].q}</h5>

        {questions[current].options.map((opt, i) => (
          <button
            key={i}
            className={`option-btn ${answers[current] === i ? 'selected' : ''}`}
            onClick={() => setAnswers({ ...answers, [current]: i })}
          >
            {opt}
          </button>
        ))}

        <div className="d-flex justify-content-between mt-3">
          <button
            className="btn btn-secondary"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
          >
            ← Previous
          </button>

          {current < questions.length - 1 ? (
            <button className="btn btn-primary" onClick={() => setCurrent(current + 1)}>
              Next →
            </button>
          ) : (
            <button className="btn btn-success" onClick={onFinish}>
              Submit Quiz
            </button>
          )}
        </div>
      </div>

      {/* Question Dots */}
      <div className="d-flex gap-2 flex-wrap mt-3">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`dot ${answers[i] !== undefined ? 'answered' : ''} ${i === current ? 'current' : ''}`}
            onClick={() => setCurrent(i)}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}