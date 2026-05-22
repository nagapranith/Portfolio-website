import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h1 className="logo">Pranith.</h1>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">Projects</a>
          <a href="/">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h2>
            Hi, I'm <span>Pranith</span>
          </h2>

          <p>
            Full Stack Developer • CSE Student • Building modern web
            experiences.
          </p>

          <button>Explore Work</button>
        </div>
      </section>

      <section className="projects">
        <h2>Featured Projects</h2>

        <div className="project-grid">
          <div className="card">
            <h3>E-Commerce App</h3>
            <p>React, Node.js, MongoDB</p>
          </div>

          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Modern responsive design</p>
          </div>

          <div className="card">
            <h3>Task Manager</h3>
            <p>Authentication & CRUD</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;