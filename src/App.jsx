//Todo App 
import TodoItem from "./components/Todo-Item";
import TodoInput from "./components/Todo-Input";
import TodoList from "./components/Todo-List";
import { useState, useEffect } from "react";

const App = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [];
});
useEffect(() => {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}, [tasks]);
const [filter, setFilter] = useState("all");

const addTask = () => {
  if (!task.trim()) return;

  const exists = tasks.some(
    (t) =>
      t.text.toLowerCase() ===
      task.toLowerCase()
  );

  if (exists) return;

  setTasks([
    ...tasks,
    {
      text: task,
      completed: false
    }
  ]);

  setTask("");
};

  const deleteTask = (indexToDelete) => {
  const updatedTasks = tasks.filter(
    (_, index) => index !== indexToDelete
  );

  setTasks(updatedTasks);
};

const toggleTask = (indexToToggle) => {
  const updatedTasks = tasks.map((t, index) => {
    if (index === indexToToggle) {
      return {
        ...t,
        completed: !t.completed
      };
    }

    return t;
  });

  setTasks(updatedTasks);
};

const filteredTasks = tasks.filter((t) => {
  if (filter === "completed") {
    return t.completed;
  }

  if (filter === "pending") {
    return !t.completed;
  }

  return true;
});

const editTask = (indexToEdit) => {
  const newTask = prompt("Edit task:");

  if (!newTask) return;

  const updatedTasks = tasks.map((t, index) => {
    if (index === indexToEdit) {
      return {
        ...t,
        text: newTask
      };
    }

    return t;
  });

  setTasks(updatedTasks);
};

const clearCompleted = () => {
  const updatedTasks = tasks.filter(
    (t) => !t.completed
  );

  setTasks(updatedTasks);
};

  return (
  <div className="app">
    <h1>Todo App 🚀</h1>

    <TodoInput
  task={task}
  setTask={setTask}
  addTask={addTask}
/>
<div className="filters">
  <button onClick={() => setFilter("all")}>
    All
  </button>

  <button
    onClick={() => setFilter("completed")}
  >
    Completed
  </button>

  <button
    onClick={() => setFilter("pending")}
  >
    Pending
  </button>
</div>
<p>
  Completed: {
    tasks.filter((t) => t.completed).length
  }
</p>

<p>
  Pending: {
    tasks.filter((t) => !t.completed).length
  }
</p>

<button onClick={clearCompleted}>
  Clear Completed
</button>

   <TodoList
  filteredTasks={filteredTasks}
  toggleTask={toggleTask}
  editTask={editTask}
  deleteTask={deleteTask}
/>
  </div>
);
}

export default App;

