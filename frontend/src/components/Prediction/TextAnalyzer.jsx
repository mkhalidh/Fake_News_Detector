import { useState } from "react";
import { analyzeText } from "../../api/newsApi";

export default function TextAnalyzer() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = async () => {
    try {
      const data = await analyzeText(text);
      setAnalysis(data);
    } catch (err) {
      alert("Analysis failed");
    }
  };

  return (
    <div className="p-4 border rounded">
      <h2 className="text-lg font-bold mb-2">Analyze Text</h2>
      <textarea
        className="border p-2 w-full rounded"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text for deeper analysis..."
      />
      <button
        onClick={handleAnalyze}
        className="bg-green-600 text-white px-4 py-2 mt-2 rounded"
      >
        Analyze
      </button>
      {analysis && (
        <pre className="mt-3 bg-gray-100 p-2 rounded text-sm overflow-x-auto">
          {JSON.stringify(analysis, null, 2)}
        </pre>
      )}
    </div>
  );
}
