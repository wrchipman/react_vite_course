// Lesson 16 — Standalone Practice: Fix the Broken To-Do List
// Reference only — never imported into the actual Watchlist app.
// Each handler below is the corrected immutable version. The comment above
// each one shows what the original broken (mutating) version looked like.

import { useState } from "react";

const initialTodos = [
  { id: 1, text: "Buy milk", completed: false, dueDate: "2026-08-20" },
  { id: 2, text: "Walk the dog", completed: true, dueDate: "2026-08-18" },
  { id: 3, text: "Finish report", completed: false, dueDate: "2026-08-25" },
];

export default function TodoRepairDemo() {
  const [todos, setTodos] = useState(initialTodos);

  // Broken: todos.push(newTodo); setTodos(todos);
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false, dueDate: null };
    setTodos((prev) => [...prev, newTodo]);
  };

  // Broken: todos.splice(index, 1); setTodos(todos);
  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Broken: todos[index].completed = !todos[index].completed; setTodos(todos);
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Broken: todos.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)); setTodos(todos);
  const sortByDueDate = () => {
    setTodos((prev) =>
      [...prev].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)),
    );
  };

  return (
    <div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text} — {todo.completed ? "Done" : "Pending"}
            <button onClick={() => toggleComplete(todo.id)}>Toggle</button>
            <button onClick={() => removeTodo(todo.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={() => addTodo("New task")}>Add Task</button>
      <button onClick={sortByDueDate}>Sort by Due Date</button>
    </div>
  );
}
