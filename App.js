import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import TaskList from "./components/TaskList";
import AddTask from "./components/AddTask";
import About from "./components/About";
import Stats from "./components/Stats";

function App() {
  return (
    <>
      {/* Navbar with Notepad Emoji */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#000' }}>
        <div className="container justify-content-center">
          <span className="navbar-brand fw-bold display-5" style={{ fontFamily: 'Poppins, sans-serif' }}>
            📝 Task Manager Pro
          </span>
        </div>
      </nav>

      {/* Top Section - continuous highlight */}
      <div className="top-section">
        <h1>Task Manager Pro</h1>
        <p>Organize your work. Track progress. Stay productive.</p>

        {/* Buttons */}
        <div className="top-buttons">
          <Link to="/add" className="btn btn-success btn-custom px-4 py-2">
            + Add Task
          </Link>
          <Link to="/" className="btn btn-primary btn-custom px-4 py-2">
            📋 View Task List
          </Link>
          <Link to="/stats" className="btn btn-dark btn-custom px-4 py-2">
  📊 View Statistics
</Link>

<Link to="/about" className="btn btn-secondary btn-custom px-4 py-2">
  ℹ️ About Project
</Link>

        </div>
      </div>

      {/* Main content */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/add" element={<AddTask />} />
          <Route path="/about" element={<About />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </div>
    </>
  );
}

export default App;








