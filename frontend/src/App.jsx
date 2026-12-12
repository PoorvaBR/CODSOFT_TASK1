import { useCallback, useEffect, useState } from "react";
import "./App.css";

const API_URL = `${(import.meta.env.VITE_API_URL || "http://127.0.0.1:5000").replace(/\/$/, "")}/api/tasks`;


function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) throw new Error("Unable to fetch tasks");

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async () => {
    if (!newTask.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTask.trim() }),
      });

      if (!response.ok) throw new Error("Unable to add task");

      setNewTask("");
      await fetchTasks();
    } catch (error) {
      console.error("Add error:", error);
      alert("Could not add task.");
    }
  };

  const editTask = async (task) => {
    const updatedTitle = window.prompt(
      "Enter updated task name:",
      task.title
    );

    if (updatedTitle === null || !updatedTitle.trim()) return;

    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: updatedTitle.trim() }),
      });

      if (!response.ok) throw new Error("Unable to edit task");

      await fetchTasks();
    } catch (error) {
      console.error("Edit error:", error);
      alert("Could not edit task.");
    }
  };

  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });

      if (!response.ok) throw new Error("Unable to update task");

      await fetchTasks();
    } catch (error) {
      console.error("Update error:", error);
      alert("Could not update task.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Unable to delete task");

      await fetchTasks();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Could not delete task.");
    }
  };

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const progress =
    tasks.length > 0
      ? Math.round((completed / tasks.length) * 100)
      : 0;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !task.completed) ||
      (filter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="app">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">T</span>
          TaskFlow<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#tasks">My Tasks</a>
        </div>

        <a href="#tasks" className="nav-button">
          Get Started <span>↗</span>
        </a>
      </nav>

      {/* HERO SECTION */}

      <main>

        <section className="hero" id="home">

          <div className="hero-content">

            <div className="hero-tag">
              <span className="status-dot"></span>
              YOUR PERSONAL PRODUCTIVITY SPACE
            </div>

            <h1>
              Make every day
              <br />
              <span className="hero-highlight">count.</span>
              <br />
              One task at a time.
            </h1>

            <p className="hero-description">
              Plan smarter. Stay focused. Get things done.
              <br />
              Everything you need to turn your plans into progress.
            </p>

            <div className="hero-actions">
              <a href="#tasks" className="primary-button">
                Explore Your Tasks <span>↗</span>
              </a>

              <a href="#features" className="secondary-button">
                Discover Features
              </a>
            </div>

            <div className="hero-footer">
              <div>
                <strong>{tasks.length}</strong>
                <span>Total tasks</span>
              </div>

              <div>
                <strong>{completed}</strong>
                <span>Completed</span>
              </div>

              <div>
                <strong>{progress}%</strong>
                <span>Productivity</span>
              </div>
            </div>

          </div>

          {/* LIVE DASHBOARD PREVIEW */}

          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="floating-label label-top">
              <span className="status-dot"></span>
              LIVE PRODUCTIVITY
            </div>

            <div className="preview-card">

              <div className="preview-header">
                <div>
                  <p className="preview-small">YOUR OVERVIEW</p>
                  <h3>Good things take focus.</h3>
                </div>

                <span className="preview-date">{today}</span>
              </div>

              <div className="preview-stats">

                <div className="preview-stat">
                  <span>Total tasks</span>
                  <strong>{tasks.length}</strong>
                  <small>All your goals</small>
                </div>

                <div className="preview-stat highlight-stat">
                  <span>Completed</span>
                  <strong>{completed}</strong>
                  <small>Great progress</small>
                </div>

              </div>

              <div className="preview-progress">

                <div className="progress-heading">
                  <span>Weekly progress</span>
                  <strong>{progress}%</strong>
                </div>

                <div className="preview-progress-bar">
                  <div
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <p>
                  {completed} out of {tasks.length} tasks completed
                </p>

              </div>

              <div className="preview-tasks">

                <div className="preview-task-heading">
                  <span>Recent tasks</span>
                  <span className="live-label">● LIVE</span>
                </div>

                {tasks.length === 0 ? (
                  <p className="preview-empty">
                    Your next achievement starts here.
                  </p>
                ) : (
                  tasks.slice(0, 3).map((task) => (
                    <div className="preview-task" key={task.id}>
                      <span className={task.completed ? "preview-check completed-check" : "preview-check"}>
                        {task.completed ? "✓" : ""}
                      </span>

                      <span className={task.completed ? "preview-done" : ""}>
                        {task.title}
                      </span>

                      <span className="preview-arrow">↗</span>
                    </div>
                  ))
                )}

              </div>

            </div>

            <div className="floating-label label-bottom">
              <span className="floating-icon">✦</span>
              Small steps. Big results.
            </div>

          </div>

        </section>

        {/* FEATURES */}

        <section className="features-section" id="features">

          <div className="section-heading">
            <p className="section-tag">BUILT FOR BETTER DAYS</p>
            <h2>
              Focus on what
              <span> matters.</span>
            </h2>
            <p>
              A simpler way to organize your work and make progress.
            </p>
          </div>

          <div className="feature-grid">

            <div className="feature-card">
              <span className="feature-icon">✦</span>
              <h3>Stay Organized</h3>
              <p>
                Keep all your tasks in one place and bring clarity
                to your everyday workflow.
              </p>
            </div>

            <div className="feature-card">
              <span className="feature-icon">↗</span>
              <h3>Track Progress</h3>
              <p>
                See your productivity grow with simple statistics
                and real-time progress tracking.
              </p>
            </div>

            <div className="feature-card">
              <span className="feature-icon">◈</span>
              <h3>Stay Focused</h3>
              <p>
                Search, manage and complete tasks without
                unnecessary distractions.
              </p>
            </div>

          </div>

        </section>

        {/* TASK DASHBOARD */}

        <section className="dashboard-section" id="dashboard">

          <div className="dashboard-heading">

            <div>
              <p className="section-tag">YOUR WORKSPACE</p>
              <h2>Make progress happen.</h2>
              <p>Everything you're working towards, all in one place.</p>
            </div>

            <div className="dashboard-date">
              {today}
            </div>

          </div>

          <div className="dashboard-stats">

            <div className="dashboard-stat">
              <span>Total Tasks</span>
              <strong>{tasks.length}</strong>
              <small>All your tasks</small>
            </div>

            <div className="dashboard-stat">
              <span>Completed</span>
              <strong>{completed}</strong>
              <small>Successfully finished</small>
            </div>

            <div className="dashboard-stat">
              <span>Pending</span>
              <strong>{pending}</strong>
              <small>Still in progress</small>
            </div>

          </div>

          <div className="productivity-card">

            <div className="productivity-heading">
              <div>
                <p className="section-tag">YOUR PERFORMANCE</p>
                <h3>Productivity overview</h3>
              </div>

              <strong>{progress}%</strong>
            </div>

            <div className="large-progress-bar">
              <div style={{ width: `${progress}%` }}></div>
            </div>

            <p>
              You've completed {completed} of {tasks.length} tasks.
              Keep moving forward.
            </p>

          </div>

        </section>

        {/* TASK MANAGEMENT */}

        <section className="tasks-section" id="tasks">

          <div className="tasks-heading">
            <div>
              <p className="section-tag">GET THINGS DONE</p>
              <h2>Your task manager.</h2>
              <p>Turn your plans into completed goals.</p>
            </div>

            <span className="task-count">
              {tasks.length} TASKS
            </span>
          </div>

          <div className="task-workspace">

            <div className="task-toolbar">

              <div className="task-input-group">
                <input
                  type="text"
                  placeholder="What needs to be done?"
                  value={newTask}
                  onChange={(event) => setNewTask(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") addTask();
                  }}
                />

                <button onClick={addTask}>
                  + Add Task
                </button>
              </div>

              <input
                className="search-input"
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

            </div>

            <div className="task-filters">

              {["all", "pending", "completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "active-filter" : ""}
                  onClick={() => setFilter(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}

            </div>

            <div className="task-list">

              {loading ? (
                <p className="empty">Loading your tasks...</p>
              ) : filteredTasks.length === 0 ? (
                <p className="empty">No tasks found. Add a new task to get started.</p>
              ) : (
                filteredTasks.map((task) => (
                  <div className="task-item" key={task.id}>

                    <div className="task-left">

                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task)}
                      />

                      <span className={task.completed ? "done" : ""}>
                        {task.title}
                      </span>

                    </div>

                    <div className="task-actions">

                      <button
                        className="edit-btn"
                        onClick={() => editTask(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteTask(task.id)}
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                ))
              )}

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#" className="logo">
          TaskFlow<span className="logo-dot">.</span>
        </a>

        <p>Designed for focus. Built for progress.</p>

        <span>© 2026 TaskFlow</span>
      </footer>

    </div>
  );
}

export default App;