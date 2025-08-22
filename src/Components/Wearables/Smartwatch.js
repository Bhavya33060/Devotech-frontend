import React from "react";
import { Link } from "react-router-dom";
import smartwatchImg from "../../images/smartwatch.jpg";
import "./Smartwatch.css";

const Smartwatch = () => {
  return (
    <div className="smartwatch-container">
      <a href="/wearables" className="back-btn">← Back to Wearables</a>

      <h1 className="smartwatch-title">Smartwatch</h1>

      <img src={smartwatchImg} alt="Smartwatch" className="smartwatch-img" />

      <p className="smartwatch-desc">
        ✨ Elevate your fitness journey with our advanced Smartwatch. It's not just a timepiece — it's your health companion, communication tool, and lifestyle enhancer all in one. 🌟
      </p>

      <div className="smartwatch-section">
        <h2>🔍 Key Features</h2>
        <ul className="smartwatch-features">
          <li>✅ Step Counter with Goal Tracking</li>
          <li>❤️ Real-time Heart Rate Monitor</li>
          <li>😴 Advanced Sleep Tracking & Analysis</li>
          <li>📞 Notifications & Call Alerts</li>
          <li>💧 Water & Sweat Resistant (IP68 Certified)</li>
          <li>📆 Calendar & Event Reminders</li>
          <li>🎵 Music Control & Playback</li>
          <li>🧘‍♂️ Breathing & Stress Management</li>
          <li>🗺️ GPS Navigation & Route History</li>
          <li>🔋 Long-lasting Battery (Up to 10 Days)</li>
        </ul>
      </div>

      <div className="smartwatch-section">
        <h2>🎯 Perfect For</h2>
        <ul className="smartwatch-usage">
          <li>🏃 Fitness Enthusiasts</li>
          <li>💼 Busy Professionals</li>
          <li>🧑‍🎓 Students on the go</li>
          <li>👨‍👩‍👧 Parents tracking routines</li>
          <li>🌍 Travelers & Explorers</li>
        </ul>
      </div>
<div className="smartwatch-cta">
  <button className="buy-now-btn">🛒 Buy Now</button>



      </div>
    </div>
  );
};

export default Smartwatch;
