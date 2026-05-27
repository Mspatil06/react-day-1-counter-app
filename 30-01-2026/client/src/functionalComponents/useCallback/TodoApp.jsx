import React, { useState, useCallback } from "react"



const TodoItem = React.memo(({ todo, deleteTodo }) => {

  console.log("Rendering:", todo)

  return (
<li>

      {todo}
<button onClick={() => deleteTodo(todo)}>Delete</button>
</li>

  )

})

function TodoApp() {

  const [todos, setTodos] = useState(["Learn React"])

  const [text, setText] = useState("")

  

  const deleteTodo = useCallback((todoToDelete) => {

    setTodos((prevTodos) =>

      prevTodos.filter((todo) => todo !== todoToDelete)

    )

  }, [])

  const addTodo = () => {

    if (text.trim() !== "") {

      setTodos([...todos, text])

      setText("")

    }

  }

  return (
<div>
<h2>Todo List</h2>
<input

        type="text"

        value={text}

        onChange={(e) => setText(e.target.value)}

      />
<button onClick={addTodo}>Add</button>
<ul>

        {todos.map((todo) => (
<TodoItem

            key={todo}

            todo={todo}

            deleteTodo={deleteTodo}

          />

        ))}
</ul>
</div>

  )

}

export default TodoApp
 




