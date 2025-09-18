import React, { useState } from "react";
import "./Login.css";


export default function Login() {
  const [users, setUsers] = useState([
    { email: "admin@test.com", password: "1234", name: "Admin User" },
  ]);

  const [activeTab, setActiveTab] = useState("login"); 
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

 
  const [forgotEmail, setForgotEmail] = useState("");
const handleLogin = (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  const password = e.target.password.value;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) alert(`Welcome, ${user.name}!`);
  else alert("Invalid credentials!");
};

  const handleSignup = (e) => {
    e.preventDefault();
    const exists = users.some(u => u.email === signupEmail);
    if (exists) alert("⚠ Account already exists!");
    else {
      setUsers([...users, { name: signupName, email: signupEmail, password: signupPassword }]);
      alert(" Account Created!");
      setActiveTab("login");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const userExists = users.some(u => u.email === forgotEmail);
    if (userExists) alert(` Password reset link sent to ${forgotEmail}`);
    else alert("Email not found!");
    setForgotEmail("");
    setActiveTab("login");
  };

  return (
    <>
      <div className="login-container">
        <div className="login-card">
          <div className="tab-buttons">
            <button
              className={activeTab === "login" ? "active" : ""}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              className={activeTab === "signup" ? "active" : ""}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
          </div>
          {activeTab === "login" && (
            <>
              <form onSubmit={handleLogin}>
                <input type="email" name="email" placeholder="Email" required />
                <input type="password" name="password" placeholder="Password" required />
                <button type="submit">Login</button>
              </form>
              <p className="small-link">
                <button onClick={() => setActiveTab("forgot")}>Forgot Password?</button>
              </p>
            </>
          )}

          {activeTab === "signup" && (
            <form onSubmit={handleSignup}>
              <input
                type="text"
                placeholder="Name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
              <button type="submit">Sign Up</button>
            </form>
          )}
          {activeTab === "forgot" && (
            <>
              <form onSubmit={handleForgotPassword}>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
                <button type="submit">Send Reset Link</button>
              </form>
              <p className="small-link">
                <button onClick={() => setActiveTab("login")}>Back to Login</button>
              </p>
            </>
          )}
        </div>
      </div>
     
    </>
  );
}