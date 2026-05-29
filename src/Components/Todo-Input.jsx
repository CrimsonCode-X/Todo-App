const TodoInput = ({
  task,
  setTask,
  addTask
}) => {
    console.log(task);
  return (
    <>
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) =>
          setTask(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTask();
          }
        }}
      />

      <button onClick={addTask}>
        Add
      </button>
    </>
  );
};

export default TodoInput;