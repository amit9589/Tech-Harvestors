import React, { useState } from "react";

export default function LoginSignUp2({ onLogin }) {
  const [activeTab, setActiveTab] = useState("login");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // ✅ Handle Signup with backend API
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: signupName,
          email: signupEmail,
          password: signupPassword,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert(data.message || "Signup successful! Please login.");
        setActiveTab("login");
      } else {
        alert(data.message || "Signup failed!");
      }
    } catch (err) {
      console.error("Signup Error:", err);
      alert("Something went wrong!");
    }
  };

  // ✅ Handle Login with backend API
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert(`Welcome, ${data.user.name}!`);
        if (onLogin) onLogin(); // ✅ frontend state update
      } else {
        alert(data.message || "Invalid credentials!");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div>
        <button
          onClick={() => setActiveTab("login")}
          className={activeTab === "login" ? "active" : ""}
        >
          Login
        </button>
        <button
          onClick={() => setActiveTab("signup")}
          className={activeTab === "signup" ? "active" : ""}
        >
          Sign Up
        </button>
      </div>

      {activeTab === "login" && (
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            required
          /><br /><br />
          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required
          /><br /><br />
          <button type="submit">Login</button>
        </form>
      )}

      {activeTab === "signup" && (
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Name"
            value={signupName}
            onChange={(e) => setSignupName(e.target.value)}
            required
          /><br /><br />
          <input
            type="email"
            placeholder="Email"
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
            required
          /><br /><br />
          <input
            type="password"
            placeholder="Password"
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
            required
          /><br /><br />
          <button type="submit">Sign Up</button>
        </form>
      )}
    </div>
  );
}
