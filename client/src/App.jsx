
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5001/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load tasks.");
      }

      setTasks(result.data);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setEditingId(null);
  };

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing ? `${API}/${editingId}` : API,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title,
            description,
            priority
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save task.");
      }

      resetForm();
      await fetchTasks();

      setSuccess(
        isEditing
          ? "Task updated successfully!"
          : "Task added successfully!"
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setEditingId(task._id);
    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    resetForm();
    setError("");
    setSuccess("");
  };

  const toggleTask = async (task) => {
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          completed: !task.completed
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update task.");
      }

      await fetchTasks();
      setSuccess(
        task.completed
          ? "Task moved to pending."
          : "Task completed successfully!"
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete task.");
      }

      if (editingId === id) {
        resetForm();
      }

      await fetchTasks();
      setSuccess("Task deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  const formattedDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">✓</div>
          <span>TaskFlow</span>
        </div>

        <div className="topbar-right">
          <span className="online-dot"></span>
          <span>Workspace</span>
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>Student Task Manager</h1>
            <p className="welcome-text">
              Stay organized, manage your work and achieve your goals.
            </p>
          </div>

          <div className="welcome-icon">✓</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tasks</span>
              <span className="stat-icon blue-icon">▤</span>
            </div>
            <h2>{tasks.length}</h2>
            <p>All your tasks</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <span className="stat-icon green-icon">✓</span>
            </div>
            <h2>{completedCount}</h2>
            <p>Tasks finished</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <span className="stat-icon orange-icon">◷</span>
            </div>
            <h2>{pendingCount}</h2>
            <p>Tasks remaining</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="form-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">TASK DETAILS</p>
                <h2>{editingId ? "Edit Task" : "Create a Task"}</h2>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={addTask}>
              <label htmlFor="task-title">Task Title</label>
              <input
                id="task-title"
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength="100"
                required
              />

              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                placeholder="Add some details about your task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
              />

              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              <button
                className="primary-button"
                type="submit"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Task"
                  : "+ Add Task"}
              </button>

              {editingId && (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={cancelEdit}
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>

          <div className="tasks-panel">
            <div className="tasks-header">
              <div>
                <p className="eyebrow">YOUR WORK</p>
                <h2>My Tasks</h2>
              </div>

              <span className="task-count">
                {filteredTasks.length} tasks
              </span>
            </div>

            <div className="filter-tabs">
              {["All", "Pending", "Completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "filter active" : "filter"}
                  onClick={() => setFilter(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>

            {error && <div className="alert error-alert">{error}</div>}
            {success && <div className="alert success-alert">{success}</div>}

            {loading ? (
              <div className="empty-state">
                <p>Loading your tasks...</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">▤</div>
                <h3>No tasks found</h3>
                <p>Add a new task to get started.</p>
              </div>
            ) : (
              <div className="task-list">
                {filteredTasks.map((task) => (
                  <article className="task-card" key={task._id}>
                    <div className="task-main">
                      <div className="task-title-row">
                        <span
                          className={
                            task.completed
                              ? "task-check checked"
                              : "task-check"
                          }
                        >
                          {task.completed ? "✓" : ""}
                        </span>

                        <h3 className={task.completed ? "done" : ""}>
                          {task.title}
                        </h3>
                      </div>

                      {task.description && (
                        <p className="task-description">
                          {task.description}
                        </p>
                      )}

                      <div className="task-meta">
                        <span
                          className={`priority-badge ${task.priority.toLowerCase()}`}
                        >
                          {task.priority}
                        </span>

                        <span
                          className={
                            task.completed
                              ? "status-badge completed-status"
                              : "status-badge pending-status"
                          }
                        >
                          {task.completed ? "Completed" : "Pending"}
                        </span>

                        {task.createdAt && (
                          <span className="task-date">
                            {formattedDate(task.createdAt)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="task-actions">
                      <button
                        className="action-button edit-button"
                        onClick={() => editTask(task)}
                        type="button"
                      >
                        Edit
                      </button>

                      <button
                        className="action-button complete-button"
                        onClick={() => toggleTask(task)}
                        type="button"
                      >
                        {task.completed ? "Undo" : "Complete"}
                      </button>

                      <button
                        className="action-button delete-button"
                        onClick={() => deleteTask(task._id)}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <footer className="footer">
          <p>TaskFlow · Student Task Manager</p>
          <p>Built with React, Node.js, Express and MongoDB</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
