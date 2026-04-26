import { useParams, Link } from "react-router-dom";

const gradientMap = {
  "Node.js":      ["#059669", "#0d9488"],
  "MongoDB":      ["#15803d", "#166534"],
  "CSS":          ["#0284c7", "#0369a1"],
  "API":          ["#d97706", "#b45309"],
  "localStorage": ["#7c3aed", "#4f46e5"],
  "React Router": ["#db2777", "#be185d"],
  "Markdown":     ["#0891b2", "#0e7490"],
  "React":        ["#6d28d9", "#7c3aed"],
};

const PRIORITY_SKIP = ["React"];

function getGradient(tech) {
  const distinct = tech.find((t) => !PRIORITY_SKIP.includes(t) && gradientMap[t]);
  const fallback = tech.find((t) => gradientMap[t]);
  const key = distinct || fallback || "React";
  const [a, b] = gradientMap[key];
  return `linear-gradient(135deg, ${a}, ${b})`;
}

function ProjectDetail({ projects }) {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="not-found">
        <h2>Project not found.</h2>
        <Link to="/" className="btn">Back to Projects</Link>
      </div>
    );
  }

  return (
    <main className="project-detail">
      <Link to="/" className="back-link">← Back to Projects</Link>
      <div
        className="detail-banner"
        style={{ background: getGradient(project.tech) }}
      >
        <span className="detail-banner-title">{project.title}</span>
      </div>
      <h1>{project.title}</h1>
      <p className="detail-description">{project.description}</p>
      <div className="tech-tags">
        {project.tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="detail-links">
        <a href={project.github} target="_blank" rel="noreferrer" className="btn">GitHub</a>
        <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-outline">Live Demo</a>
      </div>
    </main>
  );
}

export default ProjectDetail;