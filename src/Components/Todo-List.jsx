import TodoItem from "./Todo-Item";

const TodoList = ({
  filteredTasks,
  toggleTask,
  editTask,
  deleteTask
}) => {
  return (
    <>
  {filteredTasks.length === 0 ? (
    <p>No tasks found 😄</p>
  ) : (
    filteredTasks.map((t, index) => (
      <TodoItem
        key={index}
        t={t}
        index={index}
        toggleTask={toggleTask}
        editTask={editTask}
        deleteTask={deleteTask}
      />
    ))
  )}
</>
  );
};

export default TodoList;