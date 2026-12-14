import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import TaskList, { type Task } from './TaskList';
import AddTask from './AddTask';
import Profile from './Profile';
import Auth from './Auth';
import api, { AUTH_STATE_CHANGE_EVENT, getAuthRole } from './api';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [role, setRole] = useState<string | null>(getAuthRole);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const updateRole = () => setRole(getAuthRole());
    window.addEventListener(AUTH_STATE_CHANGE_EVENT, updateRole);
    window.addEventListener("storage", updateRole);
    return () => {
      window.removeEventListener(AUTH_STATE_CHANGE_EVENT, updateRole);
      window.removeEventListener("storage", updateRole);
    };
  }, []);

  const canViewTasks = role === "admin" || role === "manager";

  useEffect(() => {
    if (!canViewTasks) {
      setTasks([]);
      return;
    }

    let cancelled = false;
    const fetchTodos = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get<Task[]>("/todos");
        if (!cancelled) {
          setTasks(Array.isArray(response.data) ? response.data : []);
        }
      } catch {
        if (!cancelled) {
          setError("ამოცანების ჩატვირთვა ვერ მოხერხდა.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchTodos();
    return () => {
      cancelled = true;
    };
  }, [canViewTasks]);

  const handleAddTask = async (title: string) => {
    setIsAdding(true);
    setError(null);
    try {
      const response = await api.post<Task>(
        "/todos",
        { title },
        { timeout: 90000 }
      );
      setTasks((prevTasks) => [...prevTasks, response.data]);
      setSearchQuery("");
    } catch {
      setError("ამოცანის დამატება ვერ მოხერხდა. სცადეთ თავიდან.");
    } finally {
      setIsAdding(false);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const total = tasks.length;

  useEffect(() => {
    document.title = `დავალებები: ${total}`;
  }, [total]);

  return (
    <div className="app-layout">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        role={role}
      />

      <main className="app-main">
        <div className="app-container">
          <Routes>
            <Route
              path="/"
              element={canViewTasks ? (
                <>
                  <AddTask onAddTask={handleAddTask} isAdding={isAdding} />
                  <TaskList
                    tasks={filteredTasks}
                    isLoading={isLoading}
                    isAdding={isAdding}
                    error={error}
                  />
                </>
              ) : (
                <Navigate to="/auth" replace />
              )}
            />
            <Route
              path="/profile"
              element={
                role === "admin" ? (
                  <Profile />
                ) : canViewTasks ? (
                  <Navigate to="/" replace />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
