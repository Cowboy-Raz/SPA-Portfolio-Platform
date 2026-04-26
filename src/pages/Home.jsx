// FIX: `useState` was used but not imported in the original
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import SearchBar from "../components/SearchBar";

function Home({ projects }) {
  const [search, setSearch] = useState("");

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="home">
      <section className="hero">
        <h1>My Project Showcase</h1>
        <p>A collection of projects built with modern web technologies.</p>
      </section>
      <SearchBar search={search} onSearchChange={setSearch} />
      <section className="projects-grid">
        {filtered.length > 0 ? (
          filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <p className="no-results">No projects match your search.</p>
        )}
      </section>
    </main>
  );
}

export default Home;