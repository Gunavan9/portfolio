import React from "react";

function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="card">
        <h2>Project 1</h2>
        <p>Student Management System</p>
        <a href="https://github.com/yourusername/project1">
          GitHub Link
        </a>
      </div>

      <div className="card">
        <h2>Project 2</h2>
        <p>HR Analytics Project</p>
        <a href="https://github.com/yourusername/project2">
          GitHub Link
        </a>
      </div>
    </div>
  );
}

export default Projects;