
const Statistics = ({ courseResults }) => {
  if (!courseResults || courseResults.length === 0) return null; // handle empty list

  const scores = courseResults.map(s => s.score);

  const average = (scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(2);
  const min = Math.min(...scores);
  const max = Math.max(...scores);

  return (
    <div className="statistics">
      <p><strong>Average:</strong> {average}</p>
      <p><strong>Min:</strong> {min}</p>
      <p><strong>Max:</strong> {max}</p>
    </div>
  );
};

export default Statistics;