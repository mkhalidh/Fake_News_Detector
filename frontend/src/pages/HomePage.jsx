import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaRobot, FaBolt, FaChartBar } from "react-icons/fa"; // Icons
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HomePage() {
  const features = [
    {
      icon: <FaRobot className="mx-auto text-5xl text-white mb-4" />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms to detect fake news patterns",
    },
    {
      icon: <FaBolt className="mx-auto text-5xl text-white mb-4" />,
      title: "Real-Time Results",
      description: "Get instant analysis of news articles and social media posts",
    },
    {
      icon: <FaChartBar className="mx-auto text-5xl text-white mb-4" />,
      title: "Detailed Insights",
      description: "Comprehensive dashboard with statistics and prediction history",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 py-20 relative">
          <div className="mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center relative z-10">
              <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
              >
                Detect Fake News with{" "}
                <span className="text-emerald-300">AI Precision</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-lg sm:text-xl text-emerald-100 mb-10 max-w-2xl mx-auto"
              >
                Our advanced AI system helps you identify fake news with{" "}
                <span className="font-semibold text-white">high accuracy</span>.
                Stay informed with reliable information.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link to="/predict" className="btn btn-primary">
                  <span> Try It Now</span>
                </Link>
                <Link to="/about" className="btn btn-outline">
                  <span>Learn More</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gradient-to-br from-emerald-600 via-green-700 to-teal-800 py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-extrabold text-center mb-12 text-white"
            >
              Why Choose <span className="text-emerald-300">Our Platform?</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg text-center border border-emerald-500/30 hover:scale-105 transition-transform"
                >
                  {feature.icon}
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-emerald-100">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-blue-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl font-bold mb-6"
            >
              Ready to Start Detecting Fake News?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl mb-8"
            >
              Join thousands of users who trust our platform for news verification.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link
                to="/signup"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors text-lg font-medium"
              >
                Get Started Free
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
