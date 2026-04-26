import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProject({ onAddProject }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tech, setTech] = useState("");
  const [github, setGithub] = useState("");
  const [live, setLive] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation — all required fields must be non-empty
    if (!title.trim() || !description.trim() || !tech.trim()) return;

    const newProject = {
      // Use timestamp as a simple unique id for runtime-added projects
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      // Accept comma-separated tech tags and split into array
      tech: tech.split(",").map((t) => t.trim()).filter(Boolean),
      image: `https://placehold.co/400x250?text=${encodeURIComponent(title.trim())}`,
      github: github.trim() || "https://github.com",
      live: live.trim() || "https://example.com",
    };

    onAddProject(newProject);
    navigate("/");
  }

  return (
    <main className="add-project">
      <h1>Add New Project</h1>
      <form className="add-project-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Project Title *</label>
        <input
          id="title"
          type="text"
          placeholder="My Awesome Project"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          placeholder="What does this project do?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label htmlFor="tech">Technologies * (comma-separated)</label>
        <input
          id="tech"
          type="text"
          placeholder="React, Node.js, CSS"
          value={tech}
          onChange={(e) => setTech(e.target.value)}
          required
        />

        <label htmlFor="github">GitHub URL</label>
        <input
          id="github"
          type="url"
          placeholder="https://github.com/your-repo"
          value={github}
          onChange={(e) => setGithub(e.target.value)}
        />

        <label htmlFor="live">Live Demo URL</label>
        <input
          id="live"
          type="url"
          placeholder="https://your-app.com"
          value={live}
          onChange={(e) => setLive(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit" className="btn">Add Project</button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddProject;