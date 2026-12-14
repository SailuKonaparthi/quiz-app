import { useEffect, useRef, useState } from "react";
import {
  addDoc, collection, getDocs, query, orderBy, limit
} from "firebase/firestore";
import {
  ArrowRight, ArrowLeft, CheckCircle2, Clock3, Trophy,
  RotateCcw, Sparkles, Target, Zap, Medal, Crown,
  Code2, Users, Star
} from "lucide-react";

import Navbar from "./components/Navbar";
import { topics } from "./data/questions.js";
import { db, firebaseReady } from "./firebase/config.js";

const getLocalScores = () => {
  try {
    return JSON.parse(localStorage.getItem("quizverse-scores") || "[]");
  } catch {
    return [];
  }
};

export default function App() {
  const [page, setPage] = useState("home");
  const [playerName, setPlayerName] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);
  const [result, setResult] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loadingScores, setLoadingScores] = useState(false);
  const [saving, setSaving] = useState(false);
  const submitted = useRef(false);

  const questions = selectedTopic?.questions || [];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;

  const score = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.answer ? 1 : 0);
  }, 0);

  async function loadLeaderboard() {
    setLoadingScores(true);

    try {
      if (firebaseReady) {
        const scoresQuery = query(
          collection(db, "scores"),
          orderBy("score", "desc"),
          limit(100)
        );
        const snapshot = await getDocs(scoresQuery);
        setLeaderboard(snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })));
      } else {
        setLeaderboard(
          getLocalScores().sort((a, b) => b.score - a.score)
        );
      }
    } catch (error) {
      console.error("Leaderboard error:", error);
      setLeaderboard(getLocalScores().sort((a, b) => b.score - a.score));
    }

    setLoadingScores(false);
  }

  useEffect(() => {
    if (page === "leaderboard") loadLeaderboard();
  }, [page]);

  useEffect(() => {
    if (page !== "quiz") return;

    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(previous => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [page, timeLeft]);

  function startQuiz() {
    if (!playerName.trim()) {
      alert("Please enter your name first!");
      return;
    }

    if (!selectedTopic) {
      alert("Please select a topic!");
      return;
    }

    setCurrentQuestion(0);
    setAnswers({});
    setTimeLeft(selectedTopic.duration);
    setResult(null);
    submitted.current = false;
    setPage("instructions");
  }

  function beginQuiz() {
    setPage("quiz");
  }

  function chooseAnswer(option) {
    setAnswers(previous => ({
      ...previous,
      [currentQuestion]: option
    }));
  }

  function nextQuestion() {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(previous => previous + 1);
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion(previous => previous - 1);
    }
  }

  async function finishQuiz() {
    if (submitted.current) return;
    submitted.current = true;

    const finalScore = questions.reduce((total, question, index) => {
      return total + (answers[index] === question.answer ? 1 : 0);
    }, 0);

    const finalResult = {
      name: playerName.trim(),
      topic: selectedTopic.title,
      score: finalScore,
      total: totalQuestions,
      percentage: Math.round((finalScore / totalQuestions) * 100),
      date: new Date().toISOString()
    };

    setResult(finalResult);
    setPage("result");
    setSaving(true);

    try {
      if (firebaseReady) {
        await addDoc(collection(db, "scores"), finalResult);
      } else {
        const previousScores = getLocalScores();
        localStorage.setItem(
          "quizverse-scores",
          JSON.stringify([...previousScores, finalResult])
        );
      }
    } catch (error) {
      console.error("Could not save score:", error);
      const previousScores = getLocalScores();
      localStorage.setItem(
        "quizverse-scores",
        JSON.stringify([...previousScores, finalResult])
      );
    }

    setSaving(false);
  }

  function restartQuiz() {
    setSelectedTopic(null);
    setAnswers({});
    setResult(null);
    setPage("topics");
  }

  const activeQuestion = questions[currentQuestion];

  return (
    <div className="app-shell">
      <Navbar page={page} setPage={setPage} />

      <main className="container main-content">

        {/* HOME PAGE */}
        {page === "home" && (
          <section className="hero-section">
            <div className="hero-content">
              <div className="eyebrow">
                <Sparkles size={15} /> LEARN. PLAY. LEVEL UP.
              </div>

              <h1>
                Your knowledge.
                <br />
                <span>Your moment.</span>
              </h1>

              <p className="hero-description">
                Challenge yourself, explore new topics and compete
                with curious minds. Your next learning adventure starts here.
              </p>

              <div className="name-box">
                <label htmlFor="playerName">WHAT SHOULD WE CALL YOU?</label>
                <input
                  id="playerName"
                  type="text"
                  maxLength="24"
                  placeholder="Enter your name..."
                  value={playerName}
                  onChange={e => setPlayerName(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" && playerName.trim()) {
                      setPage("topics");
                    }
                  }}
                />

                <button
                  className="primary-btn"
                  onClick={() => {
                    if (!playerName.trim()) {
                      alert("Please enter your name!");
                      return;
                    }
                    setPage("topics");
                  }}
                >
                  Let's go <ArrowRight size={18} />
                </button>
              </div>

              <div className="hero-stats">
                <div><strong>04</strong><span>Quiz topics</span></div>
                <div><strong>20</strong><span>Questions</span></div>
                <div><strong>∞</strong><span>Possibilities</span></div>
              </div>
            </div>

            <div className="hero-art">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="hero-center">
                <Zap size={72} />
                <span>QUIZ<br />VERSE</span>
              </div>
              <div className="float-card float-card-one">
                <Trophy size={21} /> <span>Be the best!</span>
              </div>
              <div className="float-card float-card-two">
                <Target size={21} /> <span>Test your skills</span>
              </div>
            </div>
          </section>
        )}

        {/* TOPICS PAGE */}
        {page === "topics" && (
          <section className="inner-page">
            <div className="section-heading">
              <div className="eyebrow">CHOOSE YOUR CHALLENGE</div>
              <h2>Pick your <span>arena.</span></h2>
              <p>Hey {playerName || "there"}! What are we exploring today?</p>
            </div>

            <div className="row g-4 topic-grid">
              {topics.map(topic => (
                <div className="col-md-6 col-lg-3" key={topic.id}>
                  <button
                    className={`topic-card ${selectedTopic?.id === topic.id ? "selected" : ""}`}
                    onClick={() => setSelectedTopic(topic)}
                  >
                    <div className={`topic-icon ${topic.color}`}>
                      {topic.icon}
                    </div>
                    <h3>{topic.title}</h3>
                    <p>{topic.description}</p>
                    <div className="topic-meta">
                      <span>{topic.questions.length} Questions</span>
                      <span><Clock3 size={14} /> {topic.duration}s</span>
                    </div>
                    <div className="topic-select">
                      {selectedTopic?.id === topic.id ? "Selected ✓" : "Select topic →"}
                    </div>
                  </button>
                </div>
              ))}
            </div>

            <div className="center-action">
              <button
                className="primary-btn"
                disabled={!selectedTopic}
                onClick={startQuiz}
              >
                Continue <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

        {/* INSTRUCTIONS PAGE */}
        {page === "instructions" && (
          <section className="center-page">
            <div className="instruction-card">
              <div className="big-icon">📋</div>
              <div className="eyebrow">BEFORE YOU BEGIN</div>
              <h2>Ready, {playerName}?</h2>
              <p className="muted">
                You're about to enter the {selectedTopic?.title} arena.
              </p>

              <div className="instruction-list">
                <div><Clock3 /><span>{selectedTopic?.duration} seconds for the quiz</span></div>
                <div><Target /><span>{totalQuestions} multiple-choice questions</span></div>
                <div><CheckCircle2 /><span>One correct answer per question</span></div>
                <div><Trophy /><span>Your score will appear on the leaderboard</span></div>
              </div>

              <button className="primary-btn full-btn" onClick={beginQuiz}>
                Start quiz <Zap size={18} />
              </button>
              <button className="text-btn" onClick={() => setPage("topics")}>
                <ArrowLeft size={16} /> Change topic
              </button>
            </div>
          </section>
        )}

        {/* QUIZ PAGE */}
        {page === "quiz" && activeQuestion && (
          <section className="quiz-layout">
            <div className="quiz-topline">
              <div>
                <div className="eyebrow">{selectedTopic.title}</div>
                <h2>Let's test your <span>knowledge.</span></h2>
              </div>
              <div className={`timer ${timeLeft <= 10 ? "timer-danger" : ""}`}>
                <Clock3 size={18} />
                <span>00:{String(timeLeft).padStart(2, "0")}</span>
              </div>
            </div>

            <div className="quiz-progress-info">
              <span>QUESTION {currentQuestion + 1} OF {totalQuestions}</span>
              <span>{Math.round(((currentQuestion + 1) / totalQuestions) * 100)}%</span>
            </div>

            <div className="progress quiz-progress">
              <div
                className="progress-bar"
                style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>

            <div className="question-card">
              <div className="question-number">
                QUESTION {String(currentQuestion + 1).padStart(2, "0")}
              </div>
              <h3>{activeQuestion.question}</h3>

              <div className="options-grid">
                {activeQuestion.options.map((option, index) => (
                  <button
                    key={option}
                    className={`option-btn ${answers[currentQuestion] === option ? "chosen" : ""}`}
                    onClick={() => chooseAnswer(option)}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {answers[currentQuestion] === option &&
                      <CheckCircle2 className="option-check" size={19} />}
                  </button>
                ))}
              </div>

              <div className="quiz-controls">
                <button
                  className="secondary-btn"
                  onClick={previousQuestion}
                  disabled={currentQuestion === 0}
                >
                  <ArrowLeft size={17} /> Previous
                </button>

                {currentQuestion === totalQuestions - 1 ? (
                  <button className="primary-btn" onClick={finishQuiz}>
                    Submit quiz <CheckCircle2 size={18} />
                  </button>
                ) : (
                  <button className="primary-btn" onClick={nextQuestion}>
                    Next question <ArrowRight size={18} />
                  </button>
                )}
              </div>
            </div>

            <div className="question-dots">
              {questions.map((_, index) => (
                <button
                  key={index}
                  className={`${index === currentQuestion ? "current" : ""} ${answers[index] ? "answered" : ""}`}
                  onClick={() => setCurrentQuestion(index)}
                  aria-label={`Go to question ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <p className="muted text-center small">
              {answeredCount} of {totalQuestions} questions answered
            </p>
          </section>
        )}

        {/* RESULT PAGE */}
        {page === "result" && result && (
          <section className="center-page">
            <div className="result-card">
              <div className="result-icon"><Trophy size={42} /></div>
              <div className="eyebrow">QUIZ COMPLETED</div>
              <h2>That's a <span>wrap!</span></h2>
              <p className="muted">Great effort, {result.name}. Here's your result.</p>

              <div className="score-circle">
                <strong>{result.percentage}%</strong>
                <span>YOUR SCORE</span>
              </div>

              <div className="result-stats">
                <div><strong>{result.score}/{result.total}</strong><span>Correct</span></div>
                <div><strong>{result.total - result.score}</strong><span>Incorrect</span></div>
                <div><strong>{result.percentage}%</strong><span>Accuracy</span></div>
              </div>

              <div className="result-topic">
                <span>Topic attempted</span>
                <strong>{result.topic}</strong>
              </div>

              <p className="save-message">
                {saving ? "Saving your score..." : "Your score has been submitted!"}
              </p>

              <div className="result-actions">
                <button className="primary-btn" onClick={restartQuiz}>
                  Try another quiz <RotateCcw size={17} />
                </button>
                <button className="secondary-btn" onClick={() => setPage("leaderboard")}>
                  View leaderboard <Trophy size={17} />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* LEADERBOARD PAGE */}
        {page === "leaderboard" && (
          <section className="inner-page">
            <div className="section-heading">
              <div className="eyebrow">THE HALL OF FAME</div>
              <h2>Top <span>players.</span></h2>
              <p>Every attempt brings you one step closer to the top.</p>
            </div>

            <div className="leaderboard-card">
              <div className="leaderboard-header">
                <div><Trophy size={21} /> Leaderboard</div>
                <button className="refresh-btn" onClick={loadLeaderboard}>
                  <RotateCcw size={15} /> Refresh
                </button>
              </div>

              {loadingScores ? (
                <p className="empty-state">Loading scores...</p>
              ) : leaderboard.length === 0 ? (
                <div className="empty-state">
                  <Trophy size={38} />
                  <h3>No scores yet</h3>
                  <p>Be the first player on the leaderboard!</p>
                  <button className="primary-btn" onClick={() => setPage("topics")}>
                    Play a quiz <ArrowRight size={17} />
                  </button>
                </div>
              ) : (
                <div className="leaderboard-list">
                  {leaderboard.map((player, index) => (
                    <div className="leaderboard-row" key={player.id || index}>
                      <div className={`rank rank-${index + 1}`}>
                        {index === 0 ? <Crown size={19} /> :
                         index === 1 ? <Medal size={19} /> :
                         index === 2 ? <Medal size={19} /> : `#${index + 1}`}
                      </div>
                      <div className="player-avatar">
                        {player.name?.charAt(0)?.toUpperCase() || "?"}
                      </div>
                      <div className="player-info">
                        <strong>{player.name}</strong>
                        <span>{player.topic}</span>
                      </div>
                      <div className="player-score">
                        <strong>{player.score}/{player.total}</strong>
                        <span>{player.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="leaderboard-note">
                {firebaseReady
                  ? "Live leaderboard powered by Firebase."
                  : "Local preview: connect Firebase to share scores across devices."}
              </p>
            </div>
          </section>
        )}

        {/* ABOUT PAGE */}
        {page === "about" && (
          <section className="center-page">
            <div className="instruction-card about-card">
              <div className="big-icon"><Zap size={42} /></div>
              <div className="eyebrow">ABOUT THE PLATFORM</div>
              <h2>Welcome to <span>QuizVerse.</span></h2>
              <p className="muted">
                A fun, interactive quiz platform designed to make learning
                exciting. Challenge yourself across technology, aptitude
                and communication topics.
              </p>
              <div className="about-features">
                <div><Code2 /> Multiple learning topics</div>
                <div><Clock3 /> Timed challenges</div>
                <div><Users /> Shared leaderboard</div>
                <div><Star /> Track your performance</div>
              </div>
              <button className="primary-btn full-btn" onClick={() => setPage("home")}>
                Start exploring <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

      </main>

      <footer className="site-footer">
        <div className="footer-brand"><Zap size={17} /> QuizVerse</div>
        <p>Made for curious minds. Keep learning, keep growing.</p>
        <span>© {new Date().getFullYear()} QuizVerse</span>
      </footer>
    </div>
  );
}
