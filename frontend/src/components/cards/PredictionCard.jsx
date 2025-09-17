export default function PredictionCard({ result }) {
  const isReal = result.includes("Real");

  return (
    <div
      className={`p-4 mt-4 rounded-md font-semibold text-white ${
        isReal ? "bg-green-600" : "bg-red-600"
      }`}
    >
      {result}
    </div>
  );
}
