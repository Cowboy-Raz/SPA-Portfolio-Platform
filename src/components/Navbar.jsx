import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">Portfolio</Link>
      <div className="nav-links">
        <Link to="/">Projects</Link>
        <Link to="/add">Add Project</Link>
      </div>
    </nav>
  );
}

export default Navbar;