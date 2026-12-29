import { useState } from "react";

const start = [
  { id: 1, text: "Water plants", done: false },
  { id: 2, text: "Buy milk", done: false },
];

function TodoRepair() {
  const [tasks, setTasks] = useState(start);

  // push changed the array in state, so React saw no new array
  const addTask = () => {
    setTasks([...tasks, { id: Date.now(), text: "Call home", done: false }]);
  };
  // splice cut into the array in state
  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };
  // the task object was edited in place
  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };
  // sort rearranged the array in state and returned that same array
  const sortTasks = () => {
    setTasks([...tasks].sort((a, b) => a.text.localeCompare(b.text)));
  };

  return (
    <div>
      <button onClick={addTask}>Add</button>
      <button onClick={sortTasks}>Sort</button>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.done ? "✓ " : ""}{t.text}
            <button onClick={() => toggleTask(t.id)}>Done</button>
            <button onClick={() => removeTask(t.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoRepair;
