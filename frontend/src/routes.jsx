import { createBrowserRouter, Navigate } from "react-router-dom";
import Home from "./pages/HomePage";
import Predict from "./pages/Predict";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import PredictionDetail from "./pages/prediction/PredictionDetail";
// 👈 new import

// Authentication check
const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return !!token;
};

const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" />;
};

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { 
    path: "/predict", 
    element: <PrivateRoute><Predict /></PrivateRoute>
  },
  { 
    path: "/dashboard", 
    element: <PrivateRoute><Dashboard /></PrivateRoute>
  },
  { 
    path: "/prediction/:id",          // 👈 new dynamic route
    element: <PrivateRoute><PredictionDetail /></PrivateRoute>
  },
  { path: "/about", element: <About /> },
]);
