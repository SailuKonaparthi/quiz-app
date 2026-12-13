import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { quizzes, questions } from './data/questions';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';
import Leaderboard from './components/Leaderboard';

export default function App() {
  const [user, setUser] = useState("");
  const [page, setPage] = useState("home");
  const [quizId, setQuizId] = useState(1);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [time, setTime] = useState(600);
  const [scores, setScores] = useState(() => JSON.parse(localStorage.getItem("scores") || "[]"));

  // Timer
  useEffect(() => {
    if (page !== "quiz") return;
    if (time <= 0) { finishQuiz(); return; }
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
  }, [time, page]);

  const startQuiz = (id) => {
    if (!user.trim()) { alert("Enter your name first!"); return; }
    setQuizId(id);
    setCurrent(0);
    setAnswers({});
    setTime(600);
    setPage("quiz");
  };

  const finishQuiz = () => {
    const qs = questions[quizId];
    let score = 0;
    qs.forEach((q, i) => { if (answers[i] === q.answer) score++; });
    const entry = {
      name: user,
      quiz: quizzes.find(q => q.id === quizId).title,
      score,
      total: qs.length,
      date: new Date().toLocaleDateString()
    };
    const newScores = [...scores, entry];
    setScores(newScores);
    localStorage.setItem("scores", JSON.stringify(newScores));
    setPage("result");
  };

  const currentQuestions = questions[quizId];
  const currentQuiz = quizzes.find(q => q.id === quizId);
  const finalScore = currentQuestions.filter((q, i) => answers[i] === q.answer).length;

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark" style={{ background: 'linear-gradient(90deg,#4f46e5,#7c3aed)' }}>
        <div className="container">
          <span className="navbar-brand fw-bold" onClick={() => setPage("home")} style={{ cursor: 'pointer' }}>
            🧠 QuizApp
          </span>
          <button className="btn btn-light btn-sm" onClick={() => setPage("leaderboard")}>
            🏆 Leaderboard
          </button>
        </div>
      </nav>

      {page === "home" && (
        <Home user={user} setUser={setUser} onStart={startQuiz} onShowLeaderboard={() => setPage("leaderboard")} />
      )}

      {page === "quiz" && (
        <Quiz
          quiz={currentQuiz}
          questions={currentQuestions}
          current={current}
          setCurrent={setCurrent}
          answers={answers}
          setAnswers={setAnswers}
          time={time}
          onFinish={finishQuiz}
        />
      )}

      {page === "result" && (
        <Result
          score={finalScore}
          total={currentQuestions.length}
          onViewLeaderboard={() => setPage("leaderboard")}
          onPlayAgain={() => setPage("home")}
        />
      )}

      {page === "leaderboard" && (
        <Leaderboard scores={scores} onBack={() => setPage("home")} />
      )}
    </div>
  );
}