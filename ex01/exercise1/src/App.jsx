import { useState } from 'react'

import './App.css'
const Avatar = ({config}) => {
  return (
    <>
      <div className='container'>
        <div className='p2 border p-1'>Avatar Leaf</div>
        <h2>{config.userName}</h2>
        <p>{config.status}</p>
      </div>
    </>
  );
};

const UserProfile = ({config}) => <Avatar config={config} />;
const Sidebar = ({config}) => <UserProfile config={config} />;
const Dashboard = ({config}) => <Sidebar config={config} />;

function App() {
  const [userConfig] = useState({
    userName: "DevMaster",
    status: "Online"
  });

  return <Dashboard config = {userConfig} />;
}

export default App
