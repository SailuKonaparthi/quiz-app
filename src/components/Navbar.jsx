import { Zap, Home, BookOpen, Trophy, Info } from "lucide-react";

export default function Navbar({ page, setPage }) {
  const links = [
    { id: "home", label: "Home", icon: Home },
    { id: "topics", label: "Topics", icon: BookOpen },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "about", label: "About", icon: Info }
  ];

  return (
    <nav className="navbar navbar-expand-lg quiz-navbar">
      <div className="container">
        <button
          className="brand-button"
          onClick={() => setPage("home")}
        >
          <span className="brand-icon"><Zap size={20} /></span>
          Quiz<span>Verse</span>
        </button>

        <div className="nav-links">
          {links.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-link-custom ${page === id ? "active" : ""}`}
              onClick={() => setPage(id)}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
