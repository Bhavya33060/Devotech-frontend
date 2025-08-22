import React from "react";
import sleepImg from "../../images/recovery.png"; // Replace with your correct image
import "./Smartwatch.css"; // Reuse styling or create SleepMonitor.css if needed

const SleepMonitor = () => {
  return (
    <div className="smartwatch-container">
      
      <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="smartwatch-title">Sleep Monitor</h1>
      <img src={sleepImg} alt="Sleep Monitor" className="smartwatch-img" />
      <p className="smartwatch-desc">
        The Sleep Monitor helps you improve your sleep habits by tracking deep, light, and REM sleep stages. Receive personalized recommendations for better rest and recovery.
      </p>
      <ul className="smartwatch-features">
        <li>🛌 Tracks Deep, Light & REM Sleep</li>
        <li>📊 Sleep Score & Analysis</li>
        <li>⏰ Smart Alarm with Gentle Wake</li>
        <li>🌙 Nighttime Breathing Monitoring</li>
        <li>📱 Sync with App for Sleep Coaching</li>
        <li>🔋 Long Battery Life (7+ days)</li>
        <li>💤 Guided Relaxation Sounds</li>
        <li>📈 Progress Tracking Charts</li>
      </ul>
    </div>
  );
};

export default SleepMonitor;
