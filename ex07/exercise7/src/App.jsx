import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem("data_list");
    return saved ? JSON.parse(saved) : [];
  });
  const [searchTerm, setSearchTerm] = useState("");

  const filteredList = list.filter((item) =>
    item.text.toLowerCase().includes(searchTerm.toLocaleLowerCase())
  );
  return (
    <>
      <input className='border bg-blue-300' type='text' placeholder='Search ...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
      {filteredList.map((item) => (
        <div key={item.id}>{item.text}</div>
      ))}
    </>
  );
}

export default App
