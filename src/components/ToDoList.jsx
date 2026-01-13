import TodoItem from "./ToDoItem"

function TodoList({ todos, deleteTodo, toggleDone }) {
  if (todos.length === 0) {
    return <p>Список задач для выполнения-пуст</p>
  }
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleDone={toggleDone}
        />
      ))}
    </ul>
  )
}

export default TodoList