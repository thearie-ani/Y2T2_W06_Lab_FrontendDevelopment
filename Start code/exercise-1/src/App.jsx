import Header from "./components/Header";
import Scores from "./components/Score";
import { HTML_RESULTS } from "./data.js"
import { JAVA_RESULTS } from "./data.js";
import { PYTHON_RESULTS } from "./data.js";
import { ENGLISH_RESULTS } from "./data.js";

function App() {
  return (
    <>
      <Header batchName={"PNC batch 2024"} />

      <main className="scores-container">
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS}></Scores>
        <Scores courseName="PYTHON" courseResults={PYTHON_RESULTS}></Scores>
        <Scores courseName="HTML" courseResults={HTML_RESULTS}></Scores>
        <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS}></Scores>
      
      </main>
    </>
  );
}

export default App;
