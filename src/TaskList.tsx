import TaskCard from "./TaskCard";

export interface Task {
  id?: string | number;
  title: string;
  description?: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
  isAdding?: boolean;
  error?: string | null;
}

export default function TaskList({
  tasks,
  isLoading = false,
  isAdding = false,
  error = null,
}: TaskListProps) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="task-list">
      <div className="progress-container">
        <div className="progress-info">
          <span>შესრულების პროგრესი</span>
          <span>
            {completedCount} / {totalCount} ({percentage}%)
          </span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="task-error-banner" role="alert">
          {error}
        </div>
      )}

      {isAdding && (
        <div className="task-card ai-generating-card" aria-live="polite">
          <div className="ai-generating-header">
            <span className="ai-spinner" aria-hidden="true" />
            <span className="ai-generating-title">
              AI აგენერირებს ამოცანის აღწერას...
            </span>
          </div>
          <p className="ai-generating-subtitle">
            გთხოვთ დაელოდოთ, პროცესს შეიძლება 1 წუთამდე დასჭირდეს
          </p>
          <div className="ai-skeleton-line" />
          <div className="ai-skeleton-line short" />
        </div>
      )}

      {isLoading ? (
        <div className="task-loading-state">
          <span className="ai-spinner" aria-hidden="true" />
          <span>ამოცანები იტვირთება...</span>
        </div>
      ) : tasks.length > 0 ? (
        tasks.map((task, index) => (
          <TaskCard
            key={task.id ?? `${task.title}-${index}`}
            title={task.title}
            description={task.description}
            completed={task.completed}
          />
        ))
      ) : (
        <p style={{ textAlign: "center", color: "#94a3b8", padding: "16px 0" }}>
          დავალება ვერ მოიძებნა
        </p>
      )}
    </div>
  );
}
