import { useState } from 'react'
import './App.css'

const TaskItem = ({ data, onToggle }) => {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={data.isCompleted}
        onChange={() => onToggle(data.id)}
      />
      <span className={data.isCompleted ? "line-through text-gray-400" : ""}>
        {data.text}
      </span>
    </div>
  );
};

function App() {
  const [tasks, setTasks] = useState([
    {id: 1, text: "sleep", isCompleted: false},
    {id: 2, text: "coding", isCompleted: false},
    {id: 3, text: "eat", isCompleted: true}
  ])

  const handleToggle = (id) => {
    const updatedTasks = tasks.map((task) => 
    task.id == id ? {...task, isCompleted: !task.isCompleted } : task
  );
  setTasks(updatedTasks);
  }
  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          data={task}
          onToggle={handleToggle}
        />
      ))}
    </>
  )
}

export default App
