import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-5">
      <Link className="navbar-brand" to="/">
        📝 Task Manager Pro
      </Link>
      <div className="ms-auto d-flex gap-2">
        <Link to="/add-task" className="btn btn-success">Add Task</Link>
        <Link to="/tasks" className="btn btn-primary">View Task List</Link>
      </div>
    </nav>
  );
};

export default Navbar;
