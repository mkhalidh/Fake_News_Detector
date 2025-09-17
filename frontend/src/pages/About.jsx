import { motion } from "framer-motion";
import { FaRobot, FaBolt, FaLaptopCode } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  const teamMembers = [
    {
      name: "AI Model",
      role: "Machine Learning Core",
      description: "Trained on vast datasets to detect patterns in fake news",
      icon: <FaRobot className="text-5xl mb-4 mx-auto text-green-700" />,
    },
    {
      name: "FastAPI Backend",
      role: "Processing Engine",
      description: "High-performance backend for real-time predictions",
      icon: <FaBolt className="text-5xl mb-4 mx-auto text-green-700" />,
    },
    {
      name: "React Frontend",
      role: "User Interface",
      description: "Modern, responsive interface for seamless interaction",
      icon: <FaLaptopCode className="text-5xl mb-4 mx-auto text-green-700" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-bold text-green-900 mb-6"
            >
              About Our Mission
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-700 max-w-3xl mx-auto"
            >
              We're dedicated to fighting misinformation using cutting-edge AI technology.
              Our platform helps users identify fake news and promote truth in media.
            </motion.p>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 bg-green-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-gray-900"
            >
              Our Technology Stack
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition"
                >
                  {member.icon}
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <div className="text-green-700 font-semibold mb-4">{member.role}</div>
                  <p className="text-gray-600">{member.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-green-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-gray-900"
            >
              How It Works
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {[
                { step: "1", title: "Input Text", description: "Paste the news article or content you want to verify" },
                { step: "2", title: "AI Analysis", description: "Our ML model analyzes the content for authenticity" },
                { step: "3", title: "Get Results", description: "Receive instant feedback on the content's credibility" },
                { step: "4", title: "Track History", description: "View your prediction history and statistics" },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative text-center"
                >
                  <div className="bg-green-700 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4 mx-auto font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-5 left-full w-full h-0.5 bg-green-600 transform -translate-x-4"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
