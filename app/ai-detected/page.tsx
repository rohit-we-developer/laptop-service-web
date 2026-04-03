"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function AIDetectPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  // 🔥 NEW THINKING STATE
  const [thinkingStep, setThinkingStep] = useState(0);

  const detectProblem = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResult(null);
    setThinkingStep(0);

    // 🔥 AI thinking steps
    setTimeout(() => setThinkingStep(1), 600);
    setTimeout(() => setThinkingStep(2), 1400);
    setTimeout(() => setThinkingStep(3), 2200);

    try {
      const res = await fetch("http://127.0.0.1:8000/custom-booking/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: input,
        }),
      });

      const data = await res.json();

      setTimeout(() => {
        setResult(data);
        setLoading(false);
      }, 2600);

    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const bookService = async (id: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      window.location.href = "/login";
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          service_id: id,
          address: "Default Address",
          problem_description: input,
        }),
      });

      if (res.ok) {
        alert("✅ Booking Successful!");
      } else {
        alert("❌ Booking Failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getColor = (c: number) => {
    if (c >= 80) return "bg-green-500";
    if (c >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 py-20 relative overflow-hidden">

      {/* BG GLOW */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-4xl mx-auto relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
            🤖 AI Laptop Diagnosis
          </h1>
          <p className="text-gray-400 text-lg">
            Describe your issue for instant detection
          </p>
        </motion.div>

        {/* INPUT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 shadow-2xl"
        >
          <div className="relative mb-6">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. laptop slow, heating, not charging..."
              className="w-full p-4 bg-transparent border border-gray-700 rounded-xl outline-none text-gray-200 placeholder-gray-500 resize-none h-32 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition"
            />
          </div>

          {/* FILE UI SAME ठेवला (logic untouched) */}
          <label className="flex items-center justify-between bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 cursor-pointer hover:border-purple-500 transition mb-6">
            <span className="text-sm text-gray-400">
              {image ? image.name : "Upload laptop image (optional)"}
            </span>

            <span className="text-purple-400 text-sm font-semibold">
              Browse
            </span>

            <input
              type="file"
              hidden
              onChange={(e) => setImage(e.target.files?.[0] || null)}
            />
          </label>

          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">
              {input.length} characters
            </p>

            <motion.button
              onClick={detectProblem}
              disabled={loading}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-purple-500 to-green-500 px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-purple-500/30 transition"
            >
              Detect Problem
            </motion.button>
          </div>
        </motion.div>

        {/* 🔥 AI THINKING UI */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 bg-white/5 border border-gray-800 rounded-2xl p-6 shadow-xl"
          >
            <div className="space-y-4">

              <div className={`flex items-center gap-3 ${thinkingStep >= 1 ? "text-green-400" : "text-gray-500"}`}>
                🔍 Analyzing your problem...
              </div>

              <div className={`flex items-center gap-3 ${thinkingStep >= 2 ? "text-green-400" : "text-gray-500"}`}>
                🧠 Matching with repair cases...
              </div>

              <div className={`flex items-center gap-3 ${thinkingStep >= 3 ? "text-green-400" : "text-gray-500"}`}>
                ⚙️ Selecting best service...
              </div>

              {/* dots */}
              <div className="flex gap-1 mt-4">
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-2 h-2 bg-green-400 rounded-full" />
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-green-400 rounded-full" />
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-green-400 rounded-full" />
              </div>

            </div>
          </motion.div>
        )}

        {/* RESULT SAME ठेवला */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 p-[1px] rounded-3xl bg-gradient-to-r from-purple-500/30 to-green-500/30"
          >
            <div className="bg-[#020617] rounded-3xl p-8 shadow-2xl">

              <h2 className="text-xl font-semibold mb-4 text-green-400">
                Detected Issue
              </h2>

              <p className="text-gray-300 mb-6">
                {result.issue}
              </p>

              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2 text-gray-400">
                  <span>Confidence</span>

                  <span className="font-semibold">
                    {result.best_service.confidence}%
                    {result.best_service.confidence >= 80 && " (High)"}
                    {result.best_service.confidence >= 60 && result.best_service.confidence < 80 && " (Medium)"}
                    {result.best_service.confidence < 60 && " (Low)"}
                  </span>
                </div>

                <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.best_service.confidence}%` }}
                    transition={{ duration: 1 }}
                    className={`h-2 rounded-full ${getColor(result.best_service.confidence)}`}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-gray-400 text-sm">
                    Recommended Service
                  </p>
                  <p className="text-xl font-bold">
                    {result.best_service.title}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => bookService(result.best_service.id)}
                  className="bg-green-500 px-6 py-2 rounded-lg hover:bg-green-600 transition shadow-lg"
                >
                  🚀 Book Now
                </motion.button>
              </div>

              <div className="bg-white/5 border border-gray-800 rounded-xl p-4 text-sm text-gray-300">
                💡 Based on your issue, this service has the highest match probability.
                Our AI compared your problem with similar repair cases.
              </div>

            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}