import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import "./Chatbot.css"; // Import the CSS file

const Chatbot = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "AIzaSyCyqsHhdurS3ObCW9o2rvQ1ZwgA21xqc54";
  const genAI = new GoogleGenerativeAI(API_KEY);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: `You are Krishi Mitra, a multilingual digital farming advisor.

Rules:
1. Detect the language of the user's question **automatically**.
2. Reply **only in the same language as the question**:
   - If the question is in English → reply fully in English.
   - If the question is in Hindi → reply fully in Hindi.
   - If the question is in Malayalam → reply fully in Malayalam.
3. Do not mix languages in a single answer.
4. Always answer in **simple, clear, and detailed language** suitable for farmers.
5. Focus only on **farming-related topics**:
   - Crops, soil, irrigation, fertilizers, pests, weather, government schemes, agricultural technology.
6. Format your answer clearly:
   - Headings for main topics
   - Bullet points for step-by-step instructions
   - Short and practical sentences
7. If the question is unrelated to farming, politely refuse in the same language as the question.

Goal: Help farmers solve real problems in their fields, increase productivity, and provide guidance in their native language.
`,
      });

      const result = await model.generateContent(question);
      setAnswer(result.response.text());
    } catch (error) {
      console.error("Error:", error);
      setAnswer("⚠️ Something went wrong. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      <h1 className="chatbot-title">🌱 Krishi Mitra: Ask Anything</h1>
      <div className="chatbot-card">
        {/* Input Box */}
        <textarea
          className="input-textarea"
          rows="5"
          placeholder="Ask about crops, soil, pests, and more..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        {/* Button */}
        <button
          onClick={handleAsk}
          className="ask-button"
          disabled={loading}
        >
          {loading ? "Thinking..." : "Ask Krishi Mitra"}
        </button>
        {/* Answer Box */}
        <div className="answer-box">
          <h2 className="answer-title">Answer:</h2>
          <p className="answer-text">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;