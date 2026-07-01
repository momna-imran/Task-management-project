import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddTask() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitTask = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/tasks/create", {
        title,
        completed: false,
      });
      setTitle("");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("❌ Error adding task");
    }

    setLoading(false);
  };

  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6">
        <div className="card shadow-sm mt-4">
          <div className="card-header bg-success text-white fw-bold">
            Add New Task
          </div>
          <div className="card-body">
            <form onSubmit={submitTask}>
              <label className="form-label">Task Title</label>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="e.g. Complete Web Project"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <button className="btn btn-success w-100 btn-custom" disabled={loading}>
                {loading ? "Adding..." : "Add Task"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTask;

