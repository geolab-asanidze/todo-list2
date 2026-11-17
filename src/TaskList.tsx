import TaskCard from "./TaskCard";

export interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface TaskListProps {
  tasks: Task[];
}

export default function TaskList({ tasks }: TaskListProps) {
  const completedCount = tasks.filter((task) => task.isCompleted).length;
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

      {tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            taskDetails={task.title}
            completed={task.isCompleted}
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
