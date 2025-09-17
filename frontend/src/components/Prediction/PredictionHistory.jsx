import { useEffect, useState } from "react";
import { deletePrediction, getUserPredictions } from "../../api/newsApi";


export default function PredictionHistory() {
  const [predictions, setPredictions] = useState([]);

  const fetchPredictions = async () => {
    try {
      const data = await getUserPredictions();
      setPredictions(data.predictions || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPredictions();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deletePrediction(id);
      setPredictions(predictions.filter((p) => p._id !== id));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Your Predictions</h2>
      <ul className="space-y-2">
        {predictions.map((p) => (
          <li
            key={p._id}
            className="border p-3 rounded flex justify-between items-center"
          >
            <div>
              <p className="text-sm">{p.text.slice(0, 100)}...</p>
              <p className="text-xs text-gray-500">
                {p.result} (confidence: {Math.round(p.confidence * 100)}%)
              </p>
            </div>
            <button
              onClick={() => handleDelete(p._id)}
              className="text-red-500 text-sm"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
