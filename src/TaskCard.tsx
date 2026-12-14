interface TaskCardProps {
  title: string;
  description?: string;
  completed: boolean;
}

export default function TaskCard({ title, description, completed }: TaskCardProps) {
  return (
    <div className={`task-card ${completed ? "completed" : "pending"}`}>
      <div className="task-content">
        <h2 className="task-title">{title}</h2>
        {description && <p className="task-description">{description}</p>}
      </div>
      <p className="task-status">
        {completed ? "დასრულებულია" : "არ არის დასრულებული"}
      </p>
    </div>
  );
}
