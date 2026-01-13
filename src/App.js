import { useState } from "react"
import TodoForm from "./components/ToDoForm"
import TodoList from "./components/ToDoList"

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    setTodos([
      ...todos,
      { id: Date.now(), text, done: false }
    ])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleDone = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  } 
  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleDone={toggleDone}
      />
    </div>
  )
}

export default App