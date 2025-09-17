import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    setIsOpen(false);
  };

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white text-gray-800 shadow-lg py-3"
          : "bg-transparent text-white py-6"
      } px-6 sm:px-10 flex justify-between items-center`}
    >
      {/* Logo */}
      <Link
        to="/"
        className={`font-bold text-2xl transition-colors ${
          isScrolled ? "text-blue-600" : "text-white"
        }`}
      >
        Fake News Detector
      </Link>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 text-lg font-medium">
        <li>
          <Link to="/" className="my-button hover:text-white transition-colors">
            Home
          </Link>
        </li>
        <li>
          <Link to="/predict" className="my-button transition-colors">
            Predict
          </Link>
        </li>
        <li>
          <Link to="/about" className="my-button transition-colors">
            About
          </Link>
        </li>

        {/* Dashboard sirf jab login ho */}
        {isLoggedIn && (
          <li>
            <Link
              to="/dashboard"
              className="my-button transition-colors"
            >
              Dashboard
            </Link>
          </li>
        )}

        {isLoggedIn ? (
          <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button onClick={handleLogout} className="btn btn-danger">
              Logout
            </button>
          </motion.li>
        ) : (
          <>
            <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            </motion.li>
            <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/signup" className="btn btn-outline">
                Sign Up
              </Link>
            </motion.li>
          </>
        )}
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          className={`fixed top-0 right-0 w-2/3 h-full bg-white shadow-lg flex flex-col items-start gap-6 px-6 py-12 text-gray-800 md:hidden`}
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-600 text-lg font-medium"
          >
            Home
          </Link>
          <Link
            to="/predict"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-600 text-lg font-medium"
          >
            Predict
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-600 text-lg font-medium"
          >
            About
          </Link>

          {/* Mobile Dashboard link (only if logged in) */}
          {isLoggedIn && (
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 text-lg font-medium"
            >
              Dashboard
            </Link>
          )}

          {isLoggedIn ? (
            <button onClick={handleLogout} className="btn btn-danger w-full">
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="btn btn-primary w-full text-center"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="btn btn-outline w-full text-center"
              >
                Sign Up
              </Link>
            </>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
}
