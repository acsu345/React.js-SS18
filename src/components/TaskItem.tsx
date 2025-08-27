import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import type { Task } from "../interface/task.interface";

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const taskContext = useContext(TaskContext);

  if (!taskContext) return null;
  const { handleDeleteTask, handleToggleTask } = taskContext;

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="form-check">
        <input
          className="form-check-input me-2"
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => handleToggleTask(task.id)}
        />
        <span className="task-name">{task.name}</span>
      </div>
      <div>
        <i className="fas fa-edit text-primary me-3" role="button" />
        <i
          onClick={() => handleDeleteTask(task.id)}
          className="fas fa-trash text-danger"
          role="button"
        />
      </div>
    </li>
  );
}
