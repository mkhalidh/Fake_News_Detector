import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-white py-12">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-6">
    <div>
      <h3 className="text-lg font-semibold mb-4">Fake News Detector</h3>
      <p className="text-gray-300 mb-4">Using AI to combat misinformation...</p>
    </div>
    <div>
      <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/about" className="hover:underline">About</Link></li>
        <li><Link to="/predict" className="hover:underline">Predict</Link></li>
      </ul>
    </div>
    <div>
      <h3 className="text-lg font-semibold mb-4">Contact</h3>
      <p className="text-gray-300">📧 info@fakenewsdetector.ai</p>
      <p className="text-gray-300">📍 AI Lab, Digital World</p>
    </div>
  </div>
  <p className="text-center text-gray-400 mt-8">
    © {new Date().getFullYear()} Fake News Detector. All rights reserved.
  </p>
</footer>

  );
}
