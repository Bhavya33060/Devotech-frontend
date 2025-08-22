import React from "react";
import thermalImg from "../../images/thermal_fitness_band.png";
import "./ThermalFitnessBand.css";

const ThermalFitnessBand = () => {
  return (
    <div className="wearable-detail-container">
       <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="wearable-title">Thermal Fitness Band</h1>
      <img src={thermalImg} alt="Thermal Fitness Band" className="wearable-img" />
      <p className="wearable-desc">
        The Thermal Fitness Band provides continuous body temperature monitoring to help you optimize workouts,
        recovery, and wellness. Perfect for athletes and fitness-conscious individuals.
      </p>
      <ul className="wearable-features">
        <li>🌡️ Real-Time Temperature Monitoring</li>
        <li>📈 Temperature Trend Insights</li>
        <li>⚠️ Fever & Recovery Alerts</li>
        <li>📲 Sync with Fitness Apps</li>
        <li>🔋 7-Day Battery Life</li>
      </ul>
      <div className="button-group">
        <a href="#" className="buy-btn">🛒 Buy Now</a>
       
      </div>
    </div>
  );
};

export default ThermalFitnessBand;
