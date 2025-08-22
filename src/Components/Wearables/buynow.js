// src/Components/BuyNow.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./buynow.css";

const BuyNow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { name, price = "$0", image, features } = location.state || {};

  // If user lands here without selecting a product
  if (!name) {
    return (
      <div className="buy-now-container">
        <h1 className="error-msg">⚠ No product selected!</h1>
        <button onClick={() => navigate("/wearables")} className="back-btn">
          ← Back to Wearables
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className="buy-now-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Title */}
      <motion.h1
        className="buy-now-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {name}
      </motion.h1>

      {/* Product Image */}
      <motion.img
        src={image}
        alt={name}
        className="buy-now-img"
        whileHover={{ scale: 1.05, rotate: 2 }}
      />

      {/* Price */}
      <motion.p
        className="buy-now-price"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        💰 Price: <strong>{price}</strong>
      </motion.p>

      {/* Features List */}
      <ul className="buy-now-features">
        {features?.map((f, i) => (
          <motion.li
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 + i * 0.1 }}
            whileHover={{ x: 10, scale: 1.05 }}
          >
            {f}
          </motion.li>
        ))}
      </ul>

      {/* Buttons */}
      <div className="button-group">
        <motion.button
          className="confirm-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            navigate("/order-success", { state: { name, price, image } })
          }
        >
          ✅ Confirm Purchase
        </motion.button>

        <motion.button
          className="back-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/wearables")}
        >
          ← Back to Wearables
        </motion.button>
      </div>
    </motion.div>
  );
};

export default BuyNow;
