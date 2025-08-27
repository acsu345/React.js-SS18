import { createContext, useReducer, ReactNode } from "react";
import type { Task } from "../interface/task.interface";
import { taskReducer } from "../reducers/taskReducer";
import TodoList from "../components/TodoList";

interface TaskContextType {
  tasks: Task[];
  handleAddTask: (task: Task) => void;
  handleUpdateTask: (id: number | string, newTask: Task) => void;
  handleDeleteTask: (id: number | string) => void;
  handleToggleTask: (id: number | string) => void;
}

export const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

export default function TaskContextProvider({
  children,
}: {
  children?: ReactNode;
}) {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  const handleAddTask = (task: Task) =>
    dispatch({ type: "ADD_TASK", payload: task });
  const handleUpdateTask = (id: number | string, newTask: Task) =>
    dispatch({ type: "UPDATE_TASK", payload: { ...newTask, id } });
  const handleDeleteTask = (id: number | string) =>
    dispatch({ type: "DELETE_TASK", payload: { id } });
  const handleToggleTask = (id: number | string) =>
    dispatch({ type: "TOGGLE_TASK", payload: { id } });

  return (
    <TaskContext.Provider
      value={{ tasks, handleAddTask, handleUpdateTask, handleDeleteTask, handleToggleTask }}
    >
      {children ?? <TodoList />}
    </TaskContext.Provider>
  );
}
