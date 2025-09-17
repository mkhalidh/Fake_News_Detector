import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import { Link, useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { getUserStats, getUserPredictions, getTrendingPredictions } from "../api/newsApi";
import { getCurrentUser } from "../api/userApi";
import RecentPredictions from "../components/Prediction/RecentPrediction";
import TrendingPredictions from "../components/Prediction/trendingPrediction";

// React Icons
import { MdDashboard, MdSettings, MdExitToApp, MdPerson, MdBarChart } from "react-icons/md";
import { FaChartPie, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

// ChartJS Register
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Sidebar with "All Predictions"
const Sidebar = () => (
  <div className="w-64 bg-white p-6 h-screen overflow-y-auto shadow-md fixed">
    <div className="flex items-center mb-10">
      <div className="w-8 h-8 bg-blue-500 rounded-full mr-2"></div>
      <span className="font-bold text-xl text-black">Fake News Detector</span>
    </div>
    <nav>
      <ul>
        <li className="mb-4 text-gray-600">
          <Link to="/dashboard" className="flex items-center p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MdDashboard className="w-5 h-5 mr-3" /> Dashboard
          </Link>
        </li>
        <li className="mb-4 text-gray-600">
          <Link to="/predict" className="flex items-center p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <FaChartPie className="w-5 h-5 mr-3" /> Analyze News
          </Link>
        </li>
        <li className="mb-4 mt-8 text-gray-600">
          <Link to="/login" className="flex items-center p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MdExitToApp className="w-5 h-5 mr-3" /> Sign Out
          </Link>
        </li>
      </ul>
    </nav>
  </div>
);

// Header without search/notifications
const UserHeader = ({ user }) => (
  <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md mb-6">
    <h1 className="text-2xl font-semibold text-gray-800">Welcome back, {user?.name || "User"}</h1>
    <div className="flex items-center space-x-2">
      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
        <MdPerson className="text-gray-500" />
      </div>
      <span className="font-medium">{user?.name || "User"}</span>
    </div>
  </div>
);

const SectionHeader = ({ title }) => (
  <div className="flex justify-between items-center mb-4 mt-8">
    <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
  </div>
);

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    total_predictions: 0,
    real_count: 0,
    fake_count: 0,
    avg_confidence: 0,
    timelineData: [],
  });
  const [predictions, setPredictions] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) return navigate("/login");
    setUser(currentUser);
  }, [navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsData, predictionsData, trendingData] = await Promise.all([
          getUserStats(),
          getUserPredictions(1, 1000), // all predictions
          getTrendingPredictions(),
        ]);
        setStats(statsData);
        setPredictions(predictionsData.predictions || []);
        setTrending(trendingData || []);
      } catch (err) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const chartData = {
    labels: stats.timelineData.map((d) => d.date),
    datasets: [
      {
        label: "Predictions",
        data: stats.timelineData.map((_, index) => index + 1),
        borderColor: "rgb(16, 185, 129)",
        backgroundColor: "rgba(16, 185, 129, 0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error}</div>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <UserHeader user={user} />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow-md flex items-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
              <FaChartPie className="text-blue-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm text-gray-500">Total Predictions</h3>
              <p className="text-xl font-bold text-gray-800">{stats.total_predictions}</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow-md flex items-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
              <FaCheckCircle className="text-green-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm text-gray-500">Real News</h3>
              <p className="text-xl font-bold text-gray-800">{stats.real_count}</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow-md flex items-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mr-4">
              <FaTimesCircle className="text-red-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm text-gray-500">Fake News</h3>
              <p className="text-xl font-bold text-gray-800">{stats.fake_count}</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow-md flex items-center">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mr-4">
              <MdBarChart className="text-yellow-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-sm text-gray-500">Avg. Confidence</h3>
              <p className="text-xl font-bold text-gray-800">{stats.avg_confidence?.toFixed(2)  }</p>
            </div>
          </motion.div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <SectionHeader title="Predictions Trends" />
          <div className="h-64">
            <Line data={chartData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        {/* All Predictions */}
        <RecentPredictions predictions={predictions} title="All Predictions" />

        {/* Trending */}
        <TrendingPredictions trending={trending} />
      </div>
    </div>
  );
}
