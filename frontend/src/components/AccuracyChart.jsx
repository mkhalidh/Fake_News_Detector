import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AccuracyChart({ realCount, fakeCount }) {
  const data = {
    labels: ["Real News", "Fake News"],
    datasets: [
      {
        label: "Predictions Count",
        data: [realCount, fakeCount],
        backgroundColor: ["#16a34a", "#dc2626"], // green, red
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Prediction Counts" },
    },
  };

  return <Bar data={data} options={options} />;
}
