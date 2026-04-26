# My Project Showcase

A personal project showcase Single Page Application (SPA) built with React. This app allows users to view, search, and add projects dynamically with client-side routing.

## Live Demo

[View Live](https://example.com)

## Features

- Landing page displaying a list of projects
- Search bar that dynamically filters projects by title or description
- Add new projects via a form that updates the project list in real time
- Detailed project view accessible via client-side routing
- Responsive design that works across desktop and mobile screens

## Tech Stack

- React
- React Router DOM
- CSS (custom, no framework)
- Vite

## Project Structure

src/
├── components/
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   └── SearchBar.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProjectDetail.jsx
│   └── AddProject.jsx
├── data/
│   └── projects.js
├── App.jsx
└── App.css

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm

### Installation

1. Clone the repository
```bash
git clone https://github.com/your-username/portfolio-spa.git
```

2. Navigate into the project directory
```bash
cd portfolio-spa
```

3. Install dependencies
```bash
npm install
```

4. Start the development server
```bash
npm run dev
```

5. Open your browser and go to `http://localhost:5173`

## Usage

- **Browse projects** — the home page displays all projects as cards
- **Search** — type in the search bar to filter projects by title or description
- **View details** — click "View Details" on any card to see full project info
- **Add a project** — click "Add Project" in the navbar, fill out the form, and submit to add it to the list

## Known Limitations

- Projects added via the form are stored in React state only — they do not persist on page refresh
- GitHub and Live Demo links in seed data are placeholders

## License

MIT