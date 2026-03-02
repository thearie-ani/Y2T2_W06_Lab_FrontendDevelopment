import { useState } from 'react'
import './App.css'

const Message = ({ items }) => {
  let message;

  if (items.length === 0) {
    message = <p className='bg-red-300 p-2 border rounded-xl'>No message found!</p>;
  } else {
    message = (
      <ul className='bg-green-300 p-2 border rounded-xl'>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  }

  return <>{message}</>;
};

function App() {
  const [items, setItems] = useState(["Task"]);

  return (
    <div className='p-5'>
      <h1 className='text-xl font-bold'>Inbox</h1>
      <Message items={items} />
    </div>
  );
}

export default App;