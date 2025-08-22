// src/Components/Wearables/HeartRateMonitor.jsx
import React from "react";
import heartImg from "../../images/fat.jpg"; // Replace with correct image file if different
import "./HeartRateMonitor.css"; // ✅ Correct, based on your screenshot


const HeartRateMonitor = () => {
  return (
    <div className="smartwatch-container">
      <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="smartwatch-title">Heart Rate Monitor</h1>
      <img src={heartImg} alt="Heart Rate Monitor" className="smartwatch-img" />
      <p className="smartwatch-desc">
        The Heart Rate Monitor is your ultimate companion for accurate cardiovascular tracking.
        Whether you're training or monitoring your resting heart rate, this device delivers
        real-time metrics with medical-grade precision.
      </p>

      <ul className="smartwatch-features">
        <li>❤️ Continuous Heart Rate Monitoring</li>
        <li>📊 Real-Time ECG and Pulse Analysis</li>
        <li>⚠ Abnormal Rate Alerts</li>
        <li>🔋 Long Battery Life (7+ days)</li>
        <li>📲 Syncs with Mobile & Fitness Apps</li>
        <li>🧘 Recovery and Stress Level Tracking</li>
      </ul>

      <div className="smartwatch-cta">
  <button className="buy-now-btn">🛒 Buy Now</button>



      </div>
    </div>
  );
};

export default HeartRateMonitor;
