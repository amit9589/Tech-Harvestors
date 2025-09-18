import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Navbars
import Navbar from "./components/Navbar";
import Navbar2 from "./components/Navbar2";

// Guest pages
import Home2 from "./pages/Home2";
import AboutUs2 from "./pages/AboutUs2";
import ContactUs2 from "./pages/ContactUs2";
import LoginSignUp2 from "./pages/LoginSignUp2";

// Authenticated pages
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Advisory from "./pages/Advisory";
import MarketUpdates from "./pages/MarketUpdates";
import AboutUs from "./pages/AboutUs";
import Chatbot from "./pages/chatBot";
import CropGuide from "./pages/CropGuide";

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
  };

  return (
    <Router>
  {/* Conditional Navbar with logout prop */}
  {isLoggedIn ? <Navbar onLogout={handleLogout} /> : <Navbar2 />}

  <div style={{ paddingTop: "0px" }}>
    <Routes>
      {!isLoggedIn && (
        <>
          <Route path="/" element={<Home2 />} />
          <Route path="/about-us2" element={<AboutUs2 />} />
          <Route path="/contact-us2" element={<ContactUs2 />} />
          <Route path="/login-signup2" element={<LoginSignUp2 onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}

      {isLoggedIn && (
        <>
          <Route path="/" element={<Home2 />} />
          <Route path="/services" element={<Chatbot />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/crop-guide" element={<CropGuide />} />
          <Route path="/market-updates" element={<MarketUpdates />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}
    </Routes>
  </div>
</Router>

  );
}

export default App;
