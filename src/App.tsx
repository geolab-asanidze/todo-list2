import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import TaskList, { type Task } from './TaskList';
import AddTask from './AddTask';
import Profile from './Profile';

const initialTasks: Task[] = [
  {
    id: 1,
    title: "პირველი ლექციის ჩატარება",
    isCompleted: false,
  },
  {
    id: 2,
    title: "მეორე ლექციის ჩატარება",
    isCompleted: false,
  },
  {
    id: 3,
    title: "დავალებების გასწორდება",
    isCompleted: false,
  },
  {
    id: 4,
    title: "პრეზენტაციის მომზადება",
    isCompleted: true,
  },
  {
    id: 5,
    title: "რესურსების მოძიება",
    isCompleted: true,
  },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      isCompleted: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setSearchQuery("");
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
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="app-main">
        <div className="app-container">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <AddTask onAddTask={handleAddTask} />
                  <TaskList tasks={filteredTasks} />
                </>
              }
            />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
