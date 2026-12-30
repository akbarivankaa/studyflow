
import { useEffect, useState } from "react";

import AppHeader from "./components/AppHeader";
import AuthPage from "./components/AuthPage";
import SummaryCards from "./components/SummaryCards";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const TOKEN_KEY = "studyflow_access_token";
const USER_KEY = "studyflow_user";

async function apiRequest(url, options = {}, accessToken = "") {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.body
        ? { "Content-Type": "application/json" }
        : {}),
      ...(accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {}),
      ...options.headers,
    },
  });

  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok) {
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : data?.message || "Terjadi kesalahan pada server.";

    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

function getStoredUser() {
  try {
    const storedUser = sessionStorage.getItem(USER_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

function App() {
  const [accessToken, setAccessToken] = useState(
    () => sessionStorage.getItem(TOKEN_KEY) || ""
  );

  const [user, setUser] = useState(getStoredUser);

  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("Semua");

  const [isLoading, setIsLoading] = useState(
    () => Boolean(sessionStorage.getItem(TOKEN_KEY))
  );

  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    if (!accessToken) {
      setTasks([]);
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchTasks() {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await apiRequest(
          `${API_URL}/tasks`,
          {},
          accessToken
        );

        if (!cancelled) {
          setTasks(data);
        }
      } catch (error) {
        if (!cancelled) {
          if (error.status === 401) {
            sessionStorage.removeItem(TOKEN_KEY);
            sessionStorage.removeItem(USER_KEY);

            setAccessToken("");
            setUser(null);
            setTasks([]);
            setLoadError("");
          } else {
            setLoadError(error.message);
          }
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchTasks();

    return () => {
      cancelled = true;
    };
  }, [accessToken]);

  async function handleLogin(credentials) {
    const result = await apiRequest(
      `${API_URL}/auth/login`,
      {
        method: "POST",
        body: JSON.stringify(credentials),
      }
    );

    if (!result.accessToken) {
      throw new Error("Access token tidak ditemukan.");
    }

    sessionStorage.setItem(TOKEN_KEY, result.accessToken);
    sessionStorage.setItem(USER_KEY, JSON.stringify(result.user));

    setUser(result.user);
    setAccessToken(result.accessToken);
    setActionError("");
    setLoadError("");
    setActiveFilter("Semua");
  }

  async function handleRegister(registerData) {
    return apiRequest(
      `${API_URL}/auth/register`,
      {
        method: "POST",
        body: JSON.stringify(registerData),
      }
    );
  }

  function handleLogout() {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);

    setAccessToken("");
    setUser(null);
    setTasks([]);
    setActiveFilter("Semua");
    setLoadError("");
    setActionError("");
  }

  async function handleParseTask(description) {
    return apiRequest(
      `${API_URL}/ai/parse-task`,
      {
        method: "POST",
        body: JSON.stringify({ description }),
      },
      accessToken
    );
  }

  async function handleAddTask(newTask) {
    setActionError("");

    try {
      const createdTask = await apiRequest(
        `${API_URL}/tasks`,
        {
          method: "POST",
          body: JSON.stringify(newTask),
        },
        accessToken
      );

      setTasks((currentTasks) => [
        createdTask,
        ...currentTasks,
      ]);

      setActiveFilter("Semua");
    } catch (error) {
      setActionError(error.message);
      throw error;
    }
  }

  async function handleUpdateStatus(id, newStatus) {
    setActionError("");

    try {
      const updatedTask = await apiRequest(
        `${API_URL}/tasks/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            status: newStatus,
          }),
        },
        accessToken
      );

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      );
    } catch (error) {
      setActionError(error.message);
    }
  }

  async function handleDeleteTask(id) {
    setActionError("");

    try {
      await apiRequest(
        `${API_URL}/tasks/${id}`,
        {
          method: "DELETE",
        },
        accessToken
      );

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== id)
      );
    } catch (error) {
      setActionError(error.message);
    }
  }

  const filteredTasks =
    activeFilter === "Semua"
      ? tasks
      : tasks.filter(
          (task) => task.status === activeFilter
        );

  if (!accessToken) {
    return (
      <AuthPage
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    );
  }

  return (
    <div className="app-shell">
      <AppHeader
        user={user}
        onLogout={handleLogout}
      />

      <main className="container" id="dashboard">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">
              STUDENT TASK MANAGEMENT
            </p>

            <h1>Kelola tugasmu, capai tujuanmu.</h1>

            <p className="welcome-description">
              Semua tugas kuliahmu dalam satu tempat.
              Tetap teratur dan selesaikan satu per satu.
            </p>
          </div>

          <div className="welcome-badge">
            <span className="welcome-badge-icon">✦</span>
            <span>
              <strong>Stay focused</strong>
              <small>One task at a time</small>
            </span>
          </div>
        </section>

        <SummaryCards tasks={tasks} />

        <section className="workspace">
          <aside className="form-panel">
            <TaskForm
              onAddTask={handleAddTask}
              onParseTask={handleParseTask}
            />

            <div className="tip-card">
              <span>💡</span>
              <div>
                <strong>Tips produktivitas</strong>
                <p>
                  Kerjakan tugas dengan deadline terdekat
                  terlebih dahulu.
                </p>
              </div>
            </div>
          </aside>

          <section
            className="tasks-panel"
            id="daftar-tugas"
          >
            <div className="section-heading">
              <div>
                <h2>Daftar Tugas</h2>
                <p>Pantau progres tugas kuliahmu.</p>
              </div>

              <span className="task-count">
                {tasks.length} tugas
              </span>
            </div>

            {actionError && (
              <p className="api-error" role="alert">
                {actionError}
              </p>
            )}

            <TaskFilter
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            {isLoading ? (
              <p>Memuat data tugas dari server...</p>
            ) : loadError ? (
              <div className="empty-state">
                <h3>Gagal mengambil data tugas</h3>
                <p>{loadError}</p>
              </div>
            ) : (
              <TaskList
                tasks={filteredTasks}
                totalTasks={tasks.length}
                onUpdateStatus={handleUpdateStatus}
                onDeleteTask={handleDeleteTask}
              />
            )}
          </section>
        </section>

        <footer className="app-footer">
          <p>
            StudyFlow · Muhammad Akbar Ivanka
            · 103122400069
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
