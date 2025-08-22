// src/pages/FuelFacts/FuelFacts.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FuelFacts.css";

import caloriesImg from "../../images/calories.jpg";
import fatImg from "../../images/fat.jpg";
import carbsImg from "../../images/carbs.jpg";
import proteinImg from "../../images/protein.jpg";
import sugarImg from "../../images/sugar.jpg";
import fiberImg from "../../images/fiber.jpg";
import sodiumImg from "../../images/sodium.jpg";
import vitaminsImg from "../../images/vitamins.png";
import mineralsImg from "../../images/minerals.png";
import waterImg from "../../images/water.png";

const fuelFactsData = [
  { 
    nutrient: "Calories", 
    amount: "250 kcal", 
    image: caloriesImg, 
    color: "#FF6F61",
    info: "Calories are the main source of energy for your body. They come from carbohydrates, fats, and proteins. 250 kcal provides energy for basic activities like walking, breathing, and thinking."
  },
  { 
    nutrient: "Fat", 
    amount: "10 g", 
    image: fatImg, 
    color: "#FFB400",
    info: "Fats store energy and help absorb vitamins. Healthy fats (like omega-3) are crucial for brain and heart health."
  },
  { 
    nutrient: "Carbs", 
    amount: "30 g", 
    image: carbsImg, 
    color: "#6BCB77",
    info: "Carbohydrates are the body’s quick fuel source. They break down into glucose, powering muscles and the brain."
  },
  { 
    nutrient: "Protein", 
    amount: "8 g", 
    image: proteinImg, 
    color: "#4D96FF",
    info: "Proteins repair muscles and tissues. They are essential for growth, immunity, and maintaining body functions."
  },
  { 
    nutrient: "Sugar", 
    amount: "5 g", 
    image: sugarImg, 
    color: "#C64FFF",
    info: "Sugars provide fast energy but too much can lead to health issues. Natural sugars from fruits are healthier than added sugars."
  },
  { 
    nutrient: "Fiber", 
    amount: "3 g", 
    image: fiberImg, 
    color: "#FF4C60",
    info: "Fiber supports digestion, prevents constipation, and helps maintain healthy blood sugar levels."
  },
  { 
    nutrient: "Sodium", 
    amount: "500 mg", 
    image: sodiumImg, 
    color: "#1E90FF",
    info: "Sodium helps balance fluids in the body but high intake may increase blood pressure."
  },
  { 
    nutrient: "Vitamins", 
    amount: "A, B, C, D, E, K", 
    image: vitaminsImg, 
    color: "#FF914D",
    info: "Vitamins regulate metabolism, strengthen immunity, and support growth and development."
  },
  { 
    nutrient: "Minerals", 
    amount: "Iron, Zinc, Calcium", 
    image: mineralsImg, 
    color: "#00BFA6",
    info: "Minerals are needed for bone strength, nerve function, and oxygen transport in the body."
  },
  { 
    nutrient: "Water", 
    amount: "70% of body weight", 
    image: waterImg, 
    color: "#0096FF",
    info: "Water is vital for every process in the body including temperature control, digestion, and circulation."
  },
];

const FuelFacts = () => {
  const navigate = useNavigate();
  const [selectedFact, setSelectedFact] = useState(null);

  return (
    <div className="fuel-facts-page">
      {/* HEADER */}
      <header className="fuel-facts-header">
        <h1>⚡ Fuel Facts</h1>
        <p>Discover what powers your body every day 🚀</p>
        <div className="nav-buttons">
          <button className="nav-btn home" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="nav-btn wearables" onClick={() => navigate("/wearables")}>⌚ Wearables</button>
        </div>
      </header>

      {/* GRID */}
      <div className="fuel-facts-grid">
        {fuelFactsData.map((fact, index) => (
          <div
            className="fuel-card"
            key={index}
            style={{ borderTop: `8px solid ${fact.color}` }}
          >
            <img src={fact.image} alt={fact.nutrient} className="fuel-image" />
            <h2 style={{ color: fact.color }}>{fact.nutrient}</h2>
            <p className="fuel-amount">{fact.amount}</p>
            <button
              className="learn-btn"
              style={{ backgroundColor: fact.color }}
              onClick={() => setSelectedFact(fact)}
            >
              Learn More
            </button>
          </div>
        ))}
      </div>

      {/* POPUP */}
      {selectedFact && (
        <div className="popup-overlay" onClick={() => setSelectedFact(null)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedFact(null)}>❌</button>
            <img src={selectedFact.image} alt={selectedFact.nutrient} className="popup-img" />
            <h2 style={{ color: selectedFact.color }}>{selectedFact.nutrient}</h2>
            <p><strong>Amount:</strong> {selectedFact.amount}</p>
            <p className="popup-info">{selectedFact.info}</p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="fuel-facts-footer">
        <p>🌱 Balance your nutrients. Stay strong. Stay healthy.</p>
        <button className="back-btn" onClick={() => navigate("/")}>
          ⬅ Back to Home
        </button>
      </footer>
    </div>
  );
};

export default FuelFacts;
