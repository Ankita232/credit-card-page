import { useState } from "react";
import "./App.css";

function App() {
  const [cardName, setCardName] = useState("John Smith");
  const [cardNumber, setCardNumber] = useState("4256 7890 5678 4532");
  const [month, setMonth] = useState("09");
  const [year, setYear] = useState("2026");
  const [cvc, setCvc] = useState("345");

  return (
    <div className="container">
      {/* Card Section */}
      <div className="card-section">
        <div className="credit-card">
          <h2 className="visa">VISA</h2>

          <div className="card-number">
            {cardNumber || "0000 0000 0000 0000"}
          </div>

          <div className="card-details">
            <div>
              <p>Card Holder</p>
              <h4>{cardName || "John Smith"}</h4>
            </div>

            <div>
              <p>Expires</p>
              <h4>
                {month}/{year.slice(2)}
              </h4>
            </div>

            <div>
              <p>CVC</p>
              <h4>{cvc}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="form-section">
        <h2>Payment Details</h2>

        <input
          type="text"
          placeholder="Cardholder Name"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />

        <div className="row">
          <input
            type="text"
            placeholder="MM"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />

          <input
            type="text"
            placeholder="YYYY"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />

          <input
            type="text"
            placeholder="CVC"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
          />
        </div>

        <h3 className="amount">
          Payment Amount: <span>₹12,300</span>
        </h3>

        <button>PAY</button>
      </div>
    </div>
  );
}

export default App;