import React from "react";
import trackerImg from "../../images/cardio.png"; // Use your local image
import "./FitnessTracker.css"; // Create this CSS file for styling

const FitnessTracker = () => {
  return (
    <div className="tracker-container">
      <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="tracker-title">Fitness Tracker</h1>
      <img src={trackerImg} alt="Fitness Tracker" className="tracker-img" />

      <p className="tracker-desc">
        Empower your fitness journey with our advanced Fitness Tracker. Track activity, monitor heart rate, analyze sleep, and sync with your phone—all in one slim device!
      </p>

      <ul className="tracker-features">
        <li>🏃 Step Tracking & Distance Monitoring</li>
        <li>💓 Real-Time Heart Rate Monitor</li>
        <li>🛌 Sleep Pattern Analyzer</li>
        <li>🔔 Call & Message Notifications</li>
        <li>📱 Bluetooth Sync with Mobile App</li>
        <li>⚡ Long Battery Life (Up to 7 Days)</li>
        <li>🌧️ Water & Dust Resistant (IP68)</li>
        <li>📈 Activity Insights & Goal Reminders</li>
        <li>🎯 Calorie Counter & Burn Tracker</li>
        <li>🧠 AI Fitness Suggestions</li>
      </ul>

      <div className="tracker-cta">
        <p className="tracker-highlight">💪 Stay active. Stay connected. Stay in control.</p>
        <button className="buy-now-btn">Buy Now</button>
      </div>
    </div>
  );
};

export default FitnessTracker;
