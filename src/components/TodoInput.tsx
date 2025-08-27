import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TodoInput() {
  const [inputValue, setInputValue] = useState("");
  const [isShowError, setIsShowError] = useState(false);
  const taskContext = useContext(TaskContext);

  if (!taskContext) return null;
  const { handleAddTask } = taskContext;

  const handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    setIsShowError(!event.target.value);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue) {
      handleAddTask({
        id: Math.ceil(Math.random() * 100000000),
        name: inputValue,
        isCompleted: false,
      });
      setInputValue("");
      setIsShowError(false);
    } else {
      setIsShowError(true);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitForm} className="d-flex mb-1">
        <input
          onChange={handleChangeInput}
          value={inputValue}
          type="text"
          className="form-control me-2"
          placeholder="Nhập công việc..."
        />
        <button type="submit" className="btn btn-primary">
          Thêm
        </button>
      </form>
      {isShowError && (
        <p className="text-danger error-text mb-3 text-sm fs-6">
          Vui lòng nhập tên công việc!
        </p>
      )}
    </>
  );
}
