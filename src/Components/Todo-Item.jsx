const TodoItem = ({
  t,
  index,
  toggleTask,
  editTask,
  deleteTask
}) => {
  return (
    <div className="task">
      <span
        onClick={() => toggleTask(index)}
        style={{
          textDecoration: t.completed
            ? "line-through"
            : "none",
          cursor: "pointer"
        }}
      >
        {t.text}
      </span>

      <div>
        <button
          onClick={() => editTask(index)}
        >
          Edit
        </button>

        <button
          onClick={() => deleteTask(index)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;