import React from "react";
import "./Wellness.css";
import yogaImg from "../../images/yoga.png";
import stressImg from "../../images/mindset.png";
import foodImg from "../../images/recovery.png";

const wellnessTips = [
  {
    title: "Mindful Eating",
    image: foodImg,
    description: "Eating with awareness helps improve digestion, control weight, and boost mood.",
    advice: "Eat slowly, avoid distractions, and listen to your body’s hunger signals."
  },
  {
    title: "Stress Relief",
    image: stressImg,
    description: "Managing stress reduces anxiety and supports overall well-being.",
    advice: "Try deep breathing, aromatherapy, or short outdoor walks to reset your mind."
  },
  {
    title: "Daily Movement",
    image: yogaImg,
    description: "Regular movement boosts energy, flexibility, and mood.",
    advice: "Incorporate 10-15 minutes of light stretches or yoga every morning."
  },
  {
    title: "Hydration Check",
    image: foodImg,
    description: "Proper hydration improves energy, skin health, and metabolism.",
    advice: "Carry a water bottle and drink a glass of water every 2 hours."
  },
  {
    title: "Posture Awareness",
    image: yogaImg,
    description: "Good posture reduces back pain and improves focus.",
    advice: "Sit upright with shoulders back and take posture breaks hourly."
  },
  {
    title: "Digital Detox",
    image: stressImg,
    description: "Limiting screen time can reduce eye strain and mental fatigue.",
    advice: "Take a 10-minute screen break every hour and avoid screens 1 hour before bed."
  }
];



const Wellness = () => {
  return (
    <div className="wellness-container">
      <h1 className="wellness-title">Daily Wellness Tips</h1> 
      <p className="wellness-subtitle"></p>
      <div className="wellness-cards">
        {wellnessTips.map((tip, index) => (
          <div className="wellness-card" key={index}>
            <img src={tip.image} alt={tip.title} className="wellness-image" />
            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
            <p><strong>Try This:</strong> {tip.advice}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wellness;
