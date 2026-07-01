import React, { useEffect, useState } from "react";
import axios from "axios";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks/list");
      const sortedTasks = res.data.sort((a, b) => a.completed - b.completed);
      setTasks(sortedTasks);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    if (window.confirm("Delete this task?")) {
      await axios.delete(`http://localhost:5000/api/tasks/delete/${id}`);
      loadTasks();
    }
  };

  const completeTask = async (id) => {
    const task = tasks.find((t) => t._id === id);
    await axios.put(`http://localhost:5000/api/tasks/update/${id}`, {
      ...task,
      completed: true,
    });
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div>
      {/* Task stats badges */}
      <div className="mb-4 d-flex gap-3 flex-wrap">
        <span className="badge bg-primary">Total: {totalTasks}</span>
        <span className="badge bg-warning text-dark">Pending: {pendingTasks}</span>
        <span className="badge bg-success">Completed: {completedTasks}</span>
      </div>

      {loading ? (
        <p className="text-center mt-5">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="alert alert-info text-center">
          No tasks yet. Click <b>Add Task</b> to get started 🚀
        </div>
      ) : (
        <div className="row">
          {tasks.map((task) => (
            <div className="col-md-4 mb-3" key={task._id}>
              <div
                className={`card ${
                  task.completed ? "card-completed" : "card-pending"
                }`}
              >
                <h5>{task.title}</h5>
                <p>Status: {task.completed ? "✅ Completed" : "⏳ Pending"}</p>

                <div className="d-flex gap-2 mt-3">
                  {!task.completed && (
                    <button
                      className="btn btn-info flex-fill btn-custom"
                      onClick={() => completeTask(task._id)}
                    >
                      Complete
                    </button>
                  )}
                  <button
                    className="btn btn-danger flex-fill btn-custom"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
