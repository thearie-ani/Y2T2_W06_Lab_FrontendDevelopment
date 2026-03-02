import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("itemList");
    return saved ? JSON.parse(saved) : [];
  });

  const deleteItem = (id) => {
    const filteredItems = items.filter((item) => item.id !== id);
    
    setItems(filteredItems);
    localStorage.setItem("itemList", JSON.stringify(filteredItems));
  };
  return (
    <>
      {items.map((item) => (
        <div className='flex items-center p-3' key={item.id}>
          {item.text}
          <button className='bg-red-500 text-white p-1.5 m-3 rounded-2xl hover:bg-red-600' onClick={() => deleteItem(item.id)}>Delete</button>
        </div>
      ))}
    </>
  )
}

export default App
