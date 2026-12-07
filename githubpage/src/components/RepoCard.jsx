function RepoCard({ name, description, language, color }) {
  return (
    <div className="repo-card">
      <div className="repo-top">
        <a href="#repo" className="repo-name">{name}</a>
        <span className="badge">Public</span>
      </div>
      <p className="repo-desc">{description}</p>
      <div className="repo-lang">
        <span className="dot" style={{ backgroundColor: color }}></span>
        <span>{language}</span>
      </div>
    </div>
  );
}

export default RepoCard;
