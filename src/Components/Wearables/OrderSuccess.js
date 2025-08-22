import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 2 : 100));
    }, 100);

    const redirect = setTimeout(() => {
      navigate("/wearables"); // Redirect to shopping page
    }, 5000);

    return () => {
      clearTimeout(redirect);
      clearInterval(timer);
    };
  }, [navigate]);

  return (
    <div className="order-success-container">
      <Confetti width={window.innerWidth} height={window.innerHeight} />
      
      <div className="success-card">
        <h1 className="success-title">🎉 Order Confirmed!</h1>
        <p className="success-subtitle">Thank you for your purchase 💜</p>

        <div className="product-card">
          <img
            src="https://i.ibb.co/7tGKG2T/fitness-tracker.jpg"
            alt="Fitness Tracker"
            className="product-img"
          />
          <h2>Fitness Tracker</h2>
          <p className="price">💰 $129</p>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <button className="continue-btn" onClick={() => navigate("/wearables")}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
