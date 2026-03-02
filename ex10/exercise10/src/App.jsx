import { useState, useEffect } from 'react'
import './App.css'

function App() {
  
  const [data, setData] = useState([{id: 1, text: "sleep"}, {id: 2, text: "coding"}])

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(data));
  }, [data]);
  return <div>Save State use useEffect!!</div>
}

export default App
