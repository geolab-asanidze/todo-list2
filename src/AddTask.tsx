import { useState } from "react";

interface AddTaskProps {
  onAddTask: (title: string) => Promise<void> | void;
  isAdding?: boolean;
}

export default function AddTask({ onAddTask, isAdding = false }: AddTaskProps) {
  const [taskTitle, setTaskTitle] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || isAdding) return;
    await onAddTask(taskTitle.trim());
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
        disabled={isAdding}
      />
      <button type="submit" className="add-task-button" disabled={isAdding || !taskTitle.trim()}>
        {isAdding ? (
          <span className="add-task-loading">
            <span className="ai-spinner small" aria-hidden="true" />
            AI ამუშავებს...
          </span>
        ) : (
          "დამატება"
        )}
      </button>
    </form>
  );
}
