import { useState } from "react";
import TodoList from "./components/TodoList";
import "./App.css";

//State tanımlıyoruz.
function App() {
  const [todos, setTodos] = useState([
    { text: "Learn JavaScript", completed: true },
    { text: "Learn React", completed: false },
    { text: "Have a life!", completed: false },
  ]);

  // Başlangıçta All sekmesinin seçili gelmesini istiyorum.
  const [filter, setFilter] = useState("All");

  // Yeni bir todo ekliyorum.
  const addTodo = (e) => {
    e.preventDefault();
    const input = e.target.elements.todo;
    const text = input.value.trim();
    if (text === "") return;
    setTodos([...todos, { text, completed: false }]);
    input.value = "";
  };

  // Todo tamamlandı 
  const toggleTodo = (index) => {
    const updated = todos.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTodos(updated);
  };

  // Todo silme
  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const toggleAll = (checked) => {
    setTodos(todos.map((t) => ({ ...t, completed: checked })));
  };

  // Filtre seçme işlemlerini gerçekleştiriyorum.
  const filteredTodos = todos.filter((t) => {
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
    return true;
  });

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <form onSubmit={addTodo}>
          <input
            name="todo"
            className="new-todo"
            placeholder="What needs to be done?"
            autoFocus
          />
        </form>
      </header>

      <section className="main">
        <input
          className="toggle-all"
          type="checkbox"
          onChange={(e) => toggleAll(e.target.checked)}
          checked={todos.length > 0 && todos.every((t) => t.completed)}
        />
        <label htmlFor="toggle-all">Mark all as complete</label>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </section>

      <footer className="footer">
        <span className="todo-count">
          <strong>{todos.filter((t) => !t.completed).length}</strong> items left
        </span>

        <ul className="filters">
          {["All", "Active", "Completed"].map((f) => (
            <li key={f}>
              <a
                href="#/"
                className={filter === f ? "selected" : ""}
                onClick={() => setFilter(f)}
              >
                {f}
              </a>
            </li>
          ))}
        </ul>

        <button className="clear-completed" onClick={clearCompleted}>
          Clear completed
        </button>
      </footer>
    </section>
  );
}

export default App;
