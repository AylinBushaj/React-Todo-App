import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul className="todo-list">
      {todos.map((todo, i) => (
        <TodoItem
          key={i}
          todo={todo}
          onToggle={() => onToggle(i)}
          onDelete={() => onDelete(i)}
        />
      ))}
    </ul>
  );
}

export default TodoList;
