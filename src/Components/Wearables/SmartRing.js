
import React from "react";
import "./SmartRing.css";
import smartRingImg from "../../images/mindset.png"; // Replace with your actual Smart Ring image

const SmartRing = () => {
  return (
    <div className="wearable-detail-container">
       <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="wearable-title">Smart Ring</h1>
      <img src={smartRingImg} alt="Smart Ring" className="wearable-image" />
      <p className="wearable-description">
        The Smart Ring is your ultra-compact health tracker. Monitor your sleep, heart rate,
        blood oxygen, and more — all from your finger! With sleek design, long battery life,
        and water resistance, it’s a powerful tool in a tiny package.
      </p>
      <ul className="wearable-features">
        <li>✔ Sleep & Recovery Tracking</li>
        <li>✔ Heart Rate Monitoring</li>
        <li>✔ SpO2 & Temperature Tracking</li>
        <li>✔ 7-Day Battery Life</li>
        <li>✔ Stylish Titanium Finish</li>
        <li>✔ Water Resistant</li>
      </ul>
        <div className="smartwatch-cta">
  <button className="buy-now-btn">🛒 Buy Now</button>



      </div>
    </div>
  );
};

export default SmartRing;
