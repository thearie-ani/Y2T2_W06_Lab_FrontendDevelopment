import './App.css'

const AlertBox = ({ type, message }) => {
  const styleBox = {
    error: "bg-red-200 text-red-800 ",
    success: "bg-green-200 text-green-800 ",
    warning: "bg-yellow-200 text-yellow-800 ",
  };

  return (
    <div className={`p-4 rounded-lg ${styleBox[type] || ""}`}>
      {message}
    </div>
  );
};

function App() {
  return (
    <div className="p-6 space-y-4">
      <AlertBox type="error" message="Error occured!" />
      <AlertBox type="success" message="Execution successful!" />
      <AlertBox type="warning" message="Warning, It will cause error." />
    </div>
  );
}

export default App
