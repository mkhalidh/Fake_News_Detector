import { useEffect, useState } from "react";
import { getUserStats } from "../api";

export default function UserStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getUserStats().then(setStats).catch(console.error);
  }, []);

  if (!stats) return <p className="p-4">Loading stats...</p>;

  return (
    <div className="p-4 border rounded">
      <h2 className="text-lg font-bold mb-2">Your Stats</h2>
      <p>Total Predictions: {stats.totalPredictions}</p>
      <p>Fake News Detected: {stats.fakeCount}</p>
      <p>Real News Detected: {stats.realCount}</p>
    </div>
  );
}
