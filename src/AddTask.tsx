import { useState } from "react";

interface AddTaskProps {
  onAddTask: (title: string) => void;
}

export default function AddTask({ onAddTask }: AddTaskProps) {
  const [taskTitle, setTaskTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle.trim());
    setTaskTitle("");
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-task-input"
        placeholder="შეიყვანეთ ახალი ამოცანა..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />
      <button type="submit" className="add-task-button">
        დამატება
      </button>
    </form>
  );
}
