import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getTrendingPredictions } from "../../api/newsApi";

export default function TrendingPredictions() {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setLoading(true);
        const data = await getTrendingPredictions();
        setTrending(data);
      } catch (err) {
        setError(err.message || "Failed to load trending predictions");
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin h-10 w-10 border-4 border-green-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-xl shadow-md mt-8"
    >
      <h2 className="text-lg font-bold text-gray-800 mb-4">
        🔥 Trending Predictions
      </h2>

      {trending.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trending.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="p-4 border rounded-lg bg-gray-50 shadow-sm transition" // cursor-pointer removed
            >
              <p className="text-gray-800 font-medium line-clamp-3 mb-2">{item.text}</p>
              <div className="flex justify-between items-center text-sm">
                <span className={`font-bold ${item.result === "Fake News" ? "text-red-500" : "text-green-600"}`}>
                  {item.result}
                </span>
                <span className="text-gray-800 font-semibold">{item.confidence.toFixed(2)}%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No trending predictions yet</p>
      )}
    </motion.div>
  );
}
