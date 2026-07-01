import React, { useEffect, useState } from "react";
import axios from "axios";

function Stats() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks/list")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📊 Task Statistics</h2>

      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="card p-4 text-center bg-primary text-white">
            <h4>Total Tasks</h4>
            <h1>{total}</h1>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-4 text-center bg-success text-white">
            <h4>Completed</h4>
            <h1>{completed}</h1>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-4 text-center bg-warning">
            <h4>Pending</h4>
            <h1>{pending}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
