import React from "react";
import hydrationImg from "../../images/hydration_reminder_band.png";
import "./HydrationReminderBand.css";
import { Link } from "react-router-dom";

const HydrationReminderBand = () => {
  return (
    <div className="wearable-detail-container">
      <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="wearable-title">Hydration Reminder Band</h1>
      <img src={hydrationImg} alt="Hydration Reminder Band" className="wearable-img" />
      <p className="wearable-desc">
        The Hydration Reminder Band keeps you on track with your water intake. Designed for active
        lifestyles, it vibrates gently to remind you to drink water throughout the day.
      </p>
      <ul className="wearable-features">
        <li>💧 Timed Hydration Alerts</li>
        <li>🧠 Smart Water Tracking</li>
        <li>📱 Syncs with Health App</li>
        <li>🔋 Long-lasting Battery</li>
        <li>🎯 Personalized Hydration Goals</li>
      </ul>
      <div className="button-group">
  <a href="/buy-now" className="buy-btn">🛒 Buy Now</a>
  
</div>

    </div>
  );
};

export default HydrationReminderBand;
