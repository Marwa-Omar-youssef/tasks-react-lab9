
import { useState } from "react";

function TodoListTask() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Study React", completed: false },
    { id: 2, title: "Finish Lab 9", completed: false },
    { id: 3, title: "Prepare for quiz", completed: false },
  ]);

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  return (
    <div>
      <h2>Task 6 - Todo List</h2>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            <span
              style={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
              }}
            >
              {todo.title}
            </span>
          </li>
        ))}
      </ul>

      <p>
        Completed: {todos.filter((todo) => todo.completed).length}
        {" / "}
        {todos.length}
      </p>
    </div>
  );
}

export default TodoListTask;
