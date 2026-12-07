import { useState } from "react";
import "./App.css";
import RepoCard from "./components/RepoCard";

const repos = [
  { name: "sihwebpage", description: "sih webpage", language: "HTML", color: "#e34c26" },
  { name: "snakegamepython", description: "Snake game in Python", language: "Python", color: "#3572A5" },
  { name: "new", description: "Practice project", language: "HTML", color: "#e34c26" },
  { name: "PYTHON-PROJECT", description: "User input and results project", language: "Python", color: "#3572A5" },
  { name: "Chitkara-Webpage", description: "College webpage", language: "HTML", color: "#e34c26" },
  { name: "ArchitSublok-Chitkara-Webpage", description: "Updated webpage", language: "HTML", color: "#e34c26" },
];

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState("Frontend Developer | Learning React");
  const [showMore, setShowMore] = useState(false);

  return (
    <div>
      {/* Top Navbar */}
      <header className="navbar">
        <div className="nav-top">
          <span className="logo">🐙 ArchitSublok</span>
          <input className="search" type="text" placeholder="Type / to search" readOnly />
        </div>

        <div className="tabs">
          <button
            className={activeTab === "overview" ? "tab active" : "tab"}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={activeTab === "repositories" ? "tab active" : "tab"}
            onClick={() => setActiveTab("repositories")}
          >
            Repositories (41)
          </button>
          <button
            className={activeTab === "stars" ? "tab active" : "tab"}
            onClick={() => setActiveTab("stars")}
          >
            Stars (2)
          </button>
        </div>
      </header>

      {/* Main Page */}
      <main className="container">
        {/* Left Sidebar */}
        <aside className="sidebar">
          <div className="avatar"></div>
          <h2 className="username">ArchitSublok · he/him</h2>
          <p className="bio">{bio}</p>

          {isEditing ? (
            <div>
              <input
                className="bio-input"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
              <button className="btn" onClick={() => setIsEditing(false)}>
                Save
              </button>
            </div>
          ) : (
            <button className="btn" onClick={() => setIsEditing(true)}>
              Edit profile
            </button>
          )}

          <p className="stats">17 followers · 20 following</p>
          <h3 className="small-title">Achievements</h3>
          <div className="badges">🦈 🚀 🤠</div>
        </aside>

        {/* Right Content */}
        <section className="content">
          {activeTab === "overview" && (
            <>
              <h3 className="section-title">Popular repositories</h3>
              <div className="repo-grid">
                {repos.map((repo) => (
                  <RepoCard
                    key={repo.name}
                    name={repo.name}
                    description={repo.description}
                    language={repo.language}
                    color={repo.color}
                  />
                ))}
              </div>

              <h3 className="section-title">771 contributions in the last year</h3>
              <div className="contrib-box">
                <div className="contrib-grid">
                  {Array.from({ length: 70 }).map((_, i) => (
                    <div
                      key={i}
                      className={i % 3 === 0 ? "cell green-2" : i % 5 === 0 ? "cell green-1" : "cell"}
                    />
                  ))}
                </div>
              </div>

              <h3 className="section-title">Contribution activity</h3>
              <div className="activity-box">
                <p><strong>December 2026</strong></p>
                <p>• Created 8 commits in 3 repositories</p>
                <p>• Opened 1 pull request in graduallywatermelon/GDG-Website</p>
                {showMore && <p>• Created 12 commits in November 2026</p>}
                <button className="btn" onClick={() => setShowMore(!showMore)}>
                  {showMore ? "Show less activity" : "Show more activity"}
                </button>
              </div>
            </>
          )}

          {activeTab === "repositories" && (
            <>
              <h3 className="section-title">All Repositories</h3>
              <div className="repo-grid">
                {repos.map((repo) => (
                  <RepoCard
                    key={repo.name}
                    name={repo.name}
                    description={repo.description}
                    language={repo.language}
                    color={repo.color}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === "stars" && (
            <div className="activity-box">
              <p>You have 2 starred repositories.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
