import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./payment.css";

/* Helpers */
const luhnValid = (cardNumber = "") => {
  const digits = cardNumber.replace(/\s+/g, "");
  if (!/^\d{12,19}$/.test(digits)) return false;
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (double) {
      d = d * 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
};

const formatCardNumber = (value = "") =>
  value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { name, price = "$0", image } = location.state || {};

  useEffect(() => {
    if (!name) {
      // If user opens /payment directly, send back to wearables list
      navigate("/wearables");
    }
    // eslint-disable-next-line
  }, []);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState(""); // MM/YY
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const validateExpiry = (val) => {
    if (!/^\d{2}\/\d{2}$/.test(val)) return false;
    const [mm, yy] = val.split("/").map(Number);
    if (mm < 1 || mm > 12) return false;
    const current = new Date();
    const currentYear = current.getFullYear() % 100;
    const currentMonth = current.getMonth() + 1;
    if (yy < currentYear) return false;
    if (yy === currentYear && mm < currentMonth) return false;
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!cardName.trim()) {
      setError("Please enter the name on the card.");
      return;
    }
    if (!luhnValid(cardNumber)) {
      setError("Invalid card number.");
      return;
    }
    if (!validateExpiry(expiry)) {
      setError("Invalid or expired expiry date (MM/YY).");
      return;
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      setError("Invalid CVV.");
      return;
    }

    setProcessing(true);
    // Simulated processing delay; replace with real payment integration later
    setTimeout(() => {
      setProcessing(false);
      navigate("/order-success", {
        state: { name, price, image, paid: true, cardName },
      });
    }, 1400);
  };

  return (
    <div className="payment-page">
      <motion.div
        className="payment-card"
        initial={{ opacity: 0, y: 18, scale: 0.995 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="product-summary">
          <img src={image} alt={name} className="product-thumb" />
          <div className="product-info">
            <h2>{name}</h2>
            <p className="amount">Total: <strong>{price}</strong></p>
            <p className="small-muted">Secure checkout • Encrypted</p>
          </div>
        </div>

        <div className="form-layout">
          {/* LEFT: Form */}
          <form className="payment-form" onSubmit={handleSubmit} autoComplete="off">
            <label>
              Name on card
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value.toUpperCase())}
                placeholder="FULL NAME"
                maxLength={26}
                required
              />
            </label>

            <label>
              Card number
              <input
                type="text"
                value={formatCardNumber(cardNumber)}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, "").slice(0, 19);
                  setCardNumber(raw);
                }}
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                required
              />
            </label>

            <div className="row">
              <label className="col">
                Expiry (MM/YY)
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => {
                    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                    if (v.length >= 3) v = `${v.slice(0, 2)}/${v.slice(2)}`;
                    setExpiry(v);
                  }}
                  placeholder="MM/YY"
                  required
                />
              </label>

              <label className="col">
                CVV
                <input
                  type="password"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="123"
                  inputMode="numeric"
                  required
                />
              </label>
            </div>

            {error && <div className="payment-error">{error}</div>}

            <div className="actions">
              <button type="submit" className="pay-btn" disabled={processing}>
                {processing ? <span className="spinner">Processing…</span> : `Pay ${price} — Secure Checkout`}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate(-1)}
                disabled={processing}
              >
                ← Back
              </button>
            </div>
          </form>

          {/* RIGHT: Card visual preview */}
          <div className="card-preview">
            <motion.div
              className="card-visual"
              whileHover={{ rotateY: 6 }}
              transition={{ type: "spring", stiffness: 80 }}
            >
              <div className="chip" />
              <div className="card-number-visual">
                {cardNumber ? formatCardNumber(cardNumber) : "•••• •••• •••• ••••"}
              </div>

              <div className="card-bottom">
                <div className="card-name-visual">{cardName || "CARDHOLDER"}</div>
                <div className="card-exp-visual">{expiry || "MM/YY"}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Payment;
