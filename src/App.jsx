import React, { useState } from "react";
import { motion } from "motion/react";

const API_HOST = import.meta.env.VITE_API_HOST;
const API_KEY = import.meta.env.VITE_API_KEY;

function App() {
  const [url, setUrl] = useState("");
  const [chain, setChain] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheck = async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    setChain([]);

    try {
      const res = await fetch(
        `https://${API_HOST}/api/redirect?url=${encodeURIComponent(
          url,
        )}&user-agent=default`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-host": API_HOST,
            "x-rapidapi-key": API_KEY,
          },
        },
      );

      const data = await res.json();
      console.log(data);

      if (data?.redirects) {
        setChain(data.redirects);
      } else {
        setError("No redirects found.");
      }
    } catch (err) {
      setError("Failed to fetch redirect chain.");
    }

    setLoading(false);
  };

  return (
    <>
      <div className="p-6 max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-center">
          🌐 Wheregoes – Link Redirect Checker
        </h1>
        <div className="flex gap-2">
          <input
            type="text"
            className="border px-3 py-2 flex-1 rounded"
            placeholder="Enter a URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            onClick={handleCheck}
            className="px-4 py-2 bg-blue-600 text-white rounded">
            {loading ? "Checking..." : "Check"}
          </button>
        </div>

        {error && <p className="text-red-500 mt-4">{error}</p>}

        <div className="mt-6 space-y-4">
          {chain.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-4 border rounded-lg shadow ${
                idx === chain.length - 1
                  ? "bg-green-100 border-green-500"
                  : "bg-gray-50 border-gray-300"
              }`}>
              <p className="text-sm text-gray-600">
                Step {idx + 1} – Status:{" "}
                <span
                  className={`font-semibold ${
                    step.status === 200 ? "text-green-600" : "text-yellow-600"
                  }`}>
                  {step.status}
                </span>
              </p>
              <p className="break-all text-blue-700">{step.url}</p>
            </motion.div>
          ))}
        </div>

        {chain.length > 0 && (
          <button
            className="mt-4 px-3 py-2 bg-gray-800 text-white rounded"
            onClick={() =>
              navigator.clipboard.writeText(chain[chain.length - 1].url)
            }>
            Copy Final URL
          </button>
        )}
      </div>
    </>
  );
}

export default App;
