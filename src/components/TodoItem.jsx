function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? "completed" : ""}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
        />
        <label>{todo.text}</label>
        <button className="destroy" onClick={onDelete}></button>
      </div>
    </li>
  );
}

export default TodoItem;
