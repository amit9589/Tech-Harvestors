import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import "./Advisory.css"; // new CSS for this page only

const Advisory = () => {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "AIzaSyCyqsHhdurS3ObCW9o2rvQ1ZwgA21xqc54";
  const genAI = new GoogleGenerativeAI(API_KEY);

  const handleAskAdvisor = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setReply("");

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: `You are Krishi Mitra, a personal multilingual farming advisor.

Rules:
1. Detect language automatically and reply in same language (English/Hindi/Malayalam).
2. Always answer clearly, with simple farmer-friendly steps.
3. Focus only on farming: crops, soil, pests, fertilizers, irrigation, weather, govt schemes, agri-tech.
4. Format answers with headings + bullet points.
5. If user asks irrelevant stuff, politely refuse in same language.`,
      });

      const result = await model.generateContent(query);
      setReply(result.response.text());
    } catch (error) {
      console.error("Advisor Error:", error);
      setReply("⚠️ Sorry! Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advisor3d-root">
      <div className="advisor3d-header">
        <h1 className="advisor3d-title">🌾 Hello Farmers</h1>
        <p className="advisor3d-subtitle">Your Personal AI Farming Advisor</p>
      </div>

      <div className="advisor3d-card">
        {/* Input Box */}
        <textarea
          className="advisor3d-textarea"
          rows="5"
          placeholder="Ask your personal advisor about crops, soil, pests, weather..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* Ask Button */}
        <button
          onClick={handleAskAdvisor}
          className="advisor3d-button"
          disabled={loading}
        >
          {loading ? "🌱 Thinking..." : "🚜 Get Advice"}
        </button>

        {/* Answer Box */}
        <div className="advisor3d-answer-box">
          <h2 className="advisor3d-answer-title">Advisor’s Guidance:</h2>
          <p className="advisor3d-answer-text">{reply}</p>
        </div>
      </div>
    </div>
  );
};

export default Advisory;
