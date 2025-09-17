import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
// tumhara API function
// import Navbar from "../components/Navbar";
import { getPrediction } from "../../api/newsApi";
import Navbar from "../../components/Navbar";

export default function PredictionDetail() {
  const { id } = useParams(); // URL se id le li
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        setLoading(true);
        const data = await getPrediction(id); // 👈 API call
        setPrediction(data);
      } catch (err) {
        setError(err.message || "Failed to fetch prediction");
      } finally {
        setLoading(false);
      }
    };
    fetchPrediction();
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  if (!prediction) {
    return <div className="p-8 text-center text-gray-500">No prediction found</div>;
  }

  return (
    <>
      <Navbar />
      <div className="max-w-3xl text-center mx-auto p-6 mt-10 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl text-black font-bold mb-4">Prediction Detail</h1>
        <p className="text-gray-700 mb-4">{prediction.text}</p>
        
        <div className="flex items-center justify-between">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              prediction.result === "Real News"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {prediction.result}
          </span>
          <span className="text-gray-600 text-sm">
            Confidence: {prediction.confidence.toFixed(2)}%
          </span>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Created at: {new Date(prediction.createdAt).toLocaleString()}
        </p>
      </div>
    </>
  );
}
