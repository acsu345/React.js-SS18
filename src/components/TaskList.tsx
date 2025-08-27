import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const taskContext = useContext(TaskContext);
  if (!taskContext) return null;
  const { tasks } = taskContext;

  return (
    <ul className="list-group my-3">
      {tasks.length === 0 ? (
        <li className="list-group-item">Chưa có công việc</li>
      ) : (
        tasks.map((task) => <TaskItem key={task.id} task={task} />)
      )}
    </ul>
  );
}
