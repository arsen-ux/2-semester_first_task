function TodoItem({ todo, deleteTodo, toggleDone }) {
    return (
      <li>
        <span
          onClick={() => toggleDone(todo.id)}
          style={{
            textDecoration: todo.done ? "line-through" : "none",
            cursor: "pointer",
            marginRight: "10px"
          }}
        >
          {todo.text}
        </span>
        <button onClick={() => deleteTodo(todo.id)}>delete</button>
      </li>
    )
  }
  
  export default TodoItem
  