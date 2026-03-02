import './App.css'

const SmartImage = ({ src }) => {
  if (src === "") {
    return <div className='w-full bg-gray-200 p-2 border rounded-xl'>No Image</div>;
  } else {
    return <img className= "m-2 border rounded-xl" src={src} alt='Picture' />;
  }
};

function App() {
  return (
    <>
      <SmartImage src= "" />
      <SmartImage src= "https://tse3.mm.bing.net/th/id/OIP.XuWKzv7h9SDlA7ulhf6exgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" />
    </>
  );
}

export default App;