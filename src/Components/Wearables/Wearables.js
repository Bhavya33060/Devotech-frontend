// src/pages/Wearables/Wearables.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Wearables.css";



import smartwatch from "../../images/smartwatch.jpg";
import tracker from "../../images/cardio.png";
import sleep from "../../images/recovery.png";
import heart from "../../images/fat.jpg";
import hydration from "../../images/hydration_reminder_band.png";
import Thermal from "../../images/thermal_fitness_band.png";
import Posture from "../../images/posture_corrector.png";
import Smart from "../../images/smart_ring.png";

const wearablesData = [
  {
    name: "Smartwatch",
    image: smartwatch,
    price: "$199",
    description: "Stay connected and track your fitness goals with this stylish smartwatch.",
    features: ["Step Tracking", "Notifications", "Heart Rate Monitor"],
  },
  {
    name: "Fitness Tracker",
    image: tracker,
    price: "$129",
    description: "Track your steps, heart rate, and more with this amazing fitness tracker.",
    features: ["Calorie Tracking", "Step Counter", "Sleep Analysis"],
  },
  {
    name: "Sleep Monitor",
    image: sleep,
    price: "$149",
    description: "Improve your sleep quality with this advanced sleep monitoring wearable.",
    features: ["REM Detection", "Sleep Score", "Smart Alarm"],
  },
  {
    name: "Heart Rate Monitor",
    image: heart,
    price: "$99",
    description: "Monitor your heart rate during workouts with this lightweight device.",
    features: ["Real-time BPM", "Workout Zones", "Bluetooth Sync"],
  },
  {
    name: "Posture Corrector",
    image: Posture,
    price: "$89",
    description: "Enhance spinal alignment and reduce back pain with this smart posture sensor.",
    features: ["Spine Alerts", "Mobile App Sync", "Lightweight Design"],
  },
  {
    name: "Smart Ring",
    image: Smart,
    price: "$249",
    description: "Track your sleep, heart rate, and oxygen levels discreetly with a smart ring.",
    features: ["Oxygen Monitoring", "Sleep Tracking", "Water Resistant"],
  },
  {
    name: "Hydration Reminder Band",
    image: hydration,
    price: "$79",
    description: "Stay hydrated throughout the day with intelligent hydration reminders.",
    features: ["Smart Alerts", "Daily Goals", "Battery 7 Days"],
  },
  {
    name: "Thermal Fitness Band",
    image: Thermal,
    price: "$139",
    description: "Monitor body temperature and recovery metrics with real-time insights.",
    features: ["Body Temp", "Recovery Tracker", "Workout Modes"],
  },
];

const Wearables = () => {
  const navigate = useNavigate();

  return (
    <div className="wearables-container">
      <h1 className="page-title">Discover Our Wearable Devices</h1>
      <div className="wearables-grid">
        {wearablesData.map((wearable, index) => (
          <div className="wearable-card" key={index}>
            <img src={wearable.image} alt={wearable.name} className="wearable-image" />
            <h3 className="wearable-name">{wearable.name}</h3>
            <p className="wearable-description">{wearable.description}</p>

            {/* ✅ Buy Now button */}
            <button
              className="buy-now-btn"
              onClick={() =>
                navigate("/buy-now", {
                  state: {
                    name: wearable.name,
                    price: wearable.price,
                    image: wearable.image,
                    features: wearable.features,
                  },
                })
              }
            >
              🛒 Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wearables;
