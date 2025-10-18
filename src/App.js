import React from "react";
import { Routes, Route, Link } from "react-router-dom";

// Page components
import Home from "./Components/Home";
import Login from "./Components/Login/Login";
import Signup from "./Components/Signup/Signup";
import FitnessPage from "./Components/Pages/FitnessPage";
import FuelFacts from "./Components/Pages/FuelFacts";
import RealMonitor from "./Components/RealMonitor/RealMonitor";
import Wearables from "./Components/Wearables/Wearables";
 import Health from "./Components/Health/Health";
// import HelpPage from "./Components/HelpPage/HelpPage";
import CoursesPage from "./Components/Pages/CoursesPage";
import Wellness from "./Components/Wellness/Wellness";
import UserManual from "./Components/Wearables/UserManual";

// Wearable Detail Pages
import Smartwatch from "./Components/Wearables/Smartwatch";
import FitnessTracker from "./Components/Wearables/FitnessTracker";
import SleepMonitor from "./Components/Wearables/SleepMonitor";
import HeartRateMonitor from "./Components/Wearables/HeartRateMonitor";
import PostureCorrector from "./Components/Wearables/PostureCorrector";
import SmartRing from "./Components/Wearables/SmartRing";
import HydrationReminderBand from "./Components/Wearables/HydrationReminderBand";
import ThermalFitnessBand from "./Components/Wearables/ThermalFitnessBand";
import BuyNow from "./Components/Wearables/buynow";  
import OrderSuccess from "./Components/Wearables/OrderSuccess";
import Payment from "./Components/Wearables/Payment";

const App = () => {
  const menuStyle = {
    display: "inline-block",
    padding: "12px 20px",
    color: "#9333ea",
    textDecoration: "none",
    fontWeight: 500,
    transition: "0.3s",
    border: "1px solid #9333ea",
    borderRadius: "20px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(147, 51, 234, 0.1)",
    marginRight: "10px",
  };

  return (
    <div
      className="app-container"
      style={{
        padding: "50px",
        fontFamily: "Poppins, sans-serif",
        background: "linear-gradient(to right, #f3e8ff, #ffe4f6)",
        minHeight: "100vh",
      }}
    >
      {/* Navigation Menu */}
      <nav style={{ marginBottom: "30px" }}>
        <Link to="/" style={menuStyle}>Home</Link>
        <Link to="/fitness" style={menuStyle}>Fitness</Link>
        <Link to="/fuel-facts" style={menuStyle}>Fuel Facts</Link>
        <Link to="/realmonitor" style={menuStyle}>Real Monitor</Link>
        <Link to="/wearables" style={menuStyle}>Wearables</Link>
        <Link to="/health" style={menuStyle}>Health</Link>
        <Link to="/help" style={menuStyle}>Help</Link>
        <Link to="/courses" style={menuStyle}>Courses</Link>
        <Link to="/login" style={menuStyle}>Login</Link>
        <Link to="/signup" style={menuStyle}>Signup</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/fitness" element={<FitnessPage />} />
        <Route path="/fuel-facts" element={<FuelFacts />} />
        <Route path="/realmonitor" element={<RealMonitor />} />
        <Route path="/wearables" element={<Wearables />} />
        <Route path="/health" element={<Health />} />
        <Route path="/wellness" element={<Wellness />} />
        {/* <Route path="/help" element={<HelpPage />} /> */}
        <Route path="/courses" element={<CoursesPage />} />

        {/* Wearable Detail Pages */}
        <Route path="/smartwatch" element={<Smartwatch />} />
        <Route path="/wearables/fitness-tracker" element={<FitnessTracker />} />
        <Route path="/wearables/sleep-monitor" element={<SleepMonitor />} />
        <Route path="/wearables/heart-rate-monitor" element={<HeartRateMonitor />} />
        <Route path="/wearables/posture-corrector" element={<PostureCorrector />} />
        <Route path="/wearables/smart-ring" element={<SmartRing />} />
        <Route path="/wearables/hydration-reminder-band" element={<HydrationReminderBand />} />
        <Route path="/wearables/thermal-fitness-band" element={<ThermalFitnessBand />} />
        <Route path="/wearables/smartwatch" element={<Smartwatch />} />
        <Route path="/wearables/smartwatch/manual" element={<UserManual />} />
<Route path="/order-success" element={<OrderSuccess />} />
      <Route path="/payment" element={<Payment />} />
        <Route path="/buy-now" element={<BuyNow />} />

        {/* Fallback for undefined routes */}
        <Route path="*" element={<h2>404: Page Not Found</h2>} />
      </Routes>
    </div>
  );
};

export default App;
