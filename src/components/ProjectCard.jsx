import { Link } from "react-router-dom";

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

// Skip generic "React" first — pick the most distinctive tech
const PRIORITY_SKIP = ["React"];

function getGradient(tech) {
  const distinct = tech.find((t) => !PRIORITY_SKIP.includes(t) && gradientMap[t]);
  const fallback = tech.find((t) => gradientMap[t]);
  const key = distinct || fallback || "React";
  const [a, b] = gradientMap[key];
  return `linear-gradient(135deg, ${a}, ${b})`;
}

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div
        className="card-banner"
        style={{ background: getGradient(project.tech) }}
      >
        <span className="card-banner-title">{project.title}</span>
      </div>
      <div className="card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-tags">
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <Link to={`/projects/${project.id}`} className="btn">View Details</Link>
      </div>
    </div>
  );
}

export default ProjectCard;