import React from "react";
import postureImg from "../../images/posture_corrector.png";
import "./PostureCorrector.css";

const PostureCorrector = () => {
  return (
    <div className="wearable-detail">
      <a href="/wearables" className="back-btn">← Back to Wearables</a>
      <h1 className="wearable-title">Posture Corrector</h1>
      <img src={postureImg} alt="Posture Corrector" className="wearable-img" />
      <p className="wearable-description">
        This smart posture corrector helps improve spinal alignment and reduce neck or back pain by gently reminding you to maintain correct posture during the day.
      </p>
      <ul className="wearable-features">
        <li>✔ Real-Time Posture Monitoring</li>
        <li>✔ Gentle Vibrations for Correction</li>
        <li>✔ Comfortable and Adjustable Fit</li>
        <li>✔ Daily Progress Reports via App</li>
        <li>✔ Long Battery Life</li>
      </ul>
      <div className="smartwatch-cta">
  <button className="buy-now-btn">🛒 Buy Now</button>



      </div>
    </div>
  );
};

export default PostureCorrector;
