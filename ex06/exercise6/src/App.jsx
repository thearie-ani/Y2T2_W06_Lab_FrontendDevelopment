import { useState } from 'react'
import './App.css'

const TaskForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    const newTask = {
      id : Date.now(),
      text : inputValue
    };

    onAdd(newTask);
    setInputValue("");
  }

  return (
    <div>
      <input className='m-2 border rounded-xl ' value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder='Enter task ...' />
      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
};

function App() {
   const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("data-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const handleAddTask = (newTask) => {
    const updateTasks = [...tasks, newTask];
    setTasks(updateTasks);

    localStorage.setItem("data-task", JSON.stringify(updateTasks));
  }
  return (
    <>
      <TaskForm onAdd = {handleAddTask} />
      {tasks.map((task, index) => (
        <p key={index}>{task.text}</p>
      ))}
    </>
  )
}

export default App
