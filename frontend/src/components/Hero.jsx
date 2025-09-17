export default function Hero({ onGetStarted }) {
  return (
    <section className="text-center py-20 bg-gradient-to-r from-blue-400 to-blue-600 text-white">
      <h1 className="text-5xl font-bold mb-4">Detect Fake News in Seconds</h1>
      <p className="text-xl mb-8">
        Paste any news article and instantly check if it's real or fake.
      </p>
      <button
        onClick={onGetStarted}
        className="bg-white text-blue-600 px-6 py-3 font-semibold rounded-md hover:bg-gray-100 transition"
      >
        Get Started
      </button>
    </section>
  );
}
