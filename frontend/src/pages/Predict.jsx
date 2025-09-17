import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsForm from "../components/NewsForm";
import AccuracyChart from "../components/AccuracyChart";

export default function Predict() {
  const [realCount, setRealCount] = useState(0);
  const [fakeCount, setFakeCount] = useState(0);

  // Load counts from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("predictionCounts")) || {
      real: 0,
      fake: 0,
    };
    setRealCount(stored.real);
    setFakeCount(stored.fake);
  }, []);

  // Update counts when prediction is made
 const updateCounts = (isReal) => {
  setRealCount((prevReal) => {
    const newReal = isReal ? prevReal + 1 : prevReal;
    setFakeCount((prevFake) => {
      const newFake = !isReal ? prevFake + 1 : prevFake;
      // Save both counts to localStorage once
      localStorage.setItem(
        "predictionCounts",
        JSON.stringify({ real: newReal, fake: newFake })
      );
      return newFake;
    });
    return newReal;
  });
};


  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 p-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
            Your Dashboard
          </h2>

          {/* News Form */}
          <div className="mb-10">
            <NewsForm updateCounts={updateCounts} />
          </div>

          {/* Accuracy Chart */}
          {/* <div className="bg-white p-6 rounded-lg shadow-lg">
            <AccuracyChart realCount={realCount} fakeCount={fakeCount} />
          </div> */}
        </div>
      </main>
      <Footer />
    </>
  );
}
