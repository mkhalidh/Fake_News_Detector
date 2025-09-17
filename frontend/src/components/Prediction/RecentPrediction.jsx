import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function RecentPredictions({ predictions = [], title = "Recent Predictions" }) {
  const navigate = useNavigate();

  if (!predictions.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white p-6 rounded-lg shadow-lg mb-8 text-center text-gray-500"
      >
        No predictions found.
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-lg shadow-lg mb-8"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {predictions.map((p) => (
          <motion.div
            key={p._id}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate(`/prediction/${p._id}`)}
            className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
          >
            <p className="text-gray-700 text-sm mb-2 line-clamp-2">{p.text}</p>
            <div className="flex justify-between items-center mt-auto">
              <span
                className={`px-2 py-1 text-xs rounded-full font-medium ${
                  p.result === "Real News" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}
              >
                {p.result}
              </span>
              <span className="text-xs text-gray-500">{p.confidence.toFixed(2)}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
