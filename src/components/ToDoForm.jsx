import { useState } from "react"

function TodoForm({ addTodo }) {
  const [text, setText] = useState("")

  const handleAdd = () => {
    if (text.trim() === "") return
    addTodo(text)
    setText("")
  }
  return (
    <div>
      <input
        value={text}
        onChange={(arsik) => setText(arsik.target.value)}
        placeholder="Новая задача"
      />
      <button onClick={handleAdd}>Добавить</button>
    </div>
  )
}

export default TodoForm