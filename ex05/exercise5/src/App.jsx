import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const storedData = localStorage.getItem("todo_data");
    return storedData ? JSON.parse(storedData) : [];
  });

  const [inputValue, setInputValue] = useState("");

  const addTask = () => {
    const updatedTasks = [...tasks, inputValue];
    setTasks(updatedTasks);
    localStorage.setItem("todo_data", JSON.stringify(updatedTasks));
    setInputValue("");
  };
  return (
    <div>
      <input className='border rounded-2xl p-1' placeholder='Enter task ...' type='text' value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <button onClick={addTask} >Add</button>
      <h2>Todo List: </h2>
      {tasks.map((task, index) => (
        <p key={index}>{task}</p>
      ))}
    </div>
  );
}

export default App
