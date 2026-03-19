import { useState, useEffect } from "react";
import "./App.css";
export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { text: input, done: false }]);
    setInput("");
  };

  const toggleTodo = (index) => {
    const updated = [...todos];
    updated[index].done = !updated[index].done;
    setTodos(updated);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTodo = (index) => {
    const newText = prompt("Edit todo", todos[index].text);
    if (newText && newText.trim() !== "") {
      const updated = [...todos];
      updated[index].text = newText;
      setTodos(updated);
    }
  };

  const toggleDarkMode = () => {
    document.body.classList.toggle("dark");
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.done;
    if (filter === "pending") return !todo.done;
    return true;
  });

  return (
    <div className="container">
      <h1>Todo App</h1>
      <button className="dark-mode-btn" onClick={toggleDarkMode}>
        Toggle Dark Mode
      </button>

      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="filter-group">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
      </div>

      <ul>
        {filteredTodos.map((todo, index) => (
          <li key={index}>
            <span
              className={todo.done ? "done" : ""}
              onClick={() => toggleTodo(index)}
            >
              {todo.text}
            </span>
            <div className="todo-actions">
              <button onClick={() => editTodo(index)}>Edit</button>
              <button onClick={() => deleteTodo(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
