import React from "react";

function About() {
  return (
    <div className="container mt-4">
      <div className="card p-4">
        <h2 className="mb-3">📘 About Task Manager Pro</h2>

        <p>
          <strong>Task Manager Pro</strong> is a full-stack web application
          developed as a semester project for the Web Technologies course.
        </p>

        <p>
          The purpose of this application is to help users organize their daily
          tasks, track progress, and improve productivity.
        </p>

        <h5 className="mt-3">🔧 Technologies Used</h5>
        <ul>
          <li>React.js (Frontend)</li>
          <li>Node.js & Express.js (Backend)</li>
          <li>MongoDB (Database)</li>
          <li>Bootstrap & CSS (Styling)</li>
        </ul>

        <p className="mt-3">
          This project demonstrates frontend-backend integration using REST
          APIs and follows modern web development practices.
        </p>
      </div>
    </div>
  );
}

export default About;
