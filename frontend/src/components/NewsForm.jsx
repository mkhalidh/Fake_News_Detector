import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createPrediction } from "../api/newsApi";
import { motion } from "framer-motion";
import PredictionCard from "./cards/PredictionCard";

export default function NewsForm({ updateStats }) {
  const [text, setText] = useState("");

  const mutation = useMutation({
    mutationFn: createPrediction,
    onSuccess: (prediction) => {
      updateStats?.(); // Refresh stats after new prediction
    },
    onError: (error) => {
      console.error("Prediction error:", error);
      alert(error?.detail || error || "Prediction failed");
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) mutation.mutate({ text }); // ✅ pass object instead of string
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste news text here..."
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={8}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
          disabled={mutation.isLoading}
        >
          {mutation.isLoading ? "Checking..." : "Check News"}
        </button>
      </form>

      {mutation.isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <PredictionCard
            result={mutation.data.prediction}
            confidence={mutation.data.confidence}
          />
        </motion.div>
      )}
    </div>
  );
}
