import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import AddProject from "./pages/AddProject";
import initialProjects from "./data/projects";
import "./App.css";

function App() {
  const [projects, setProjects] = useState(initialProjects);

  function handleAddProject(newProject) {
    setProjects([...projects, newProject]);
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home projects={projects} />} />
        <Route path="/projects/:id" element={<ProjectDetail projects={projects} />} />
        <Route path="/add" element={<AddProject onAddProject={handleAddProject} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;