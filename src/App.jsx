import { useState } from "react";
import "./App.css";

function App() {
  const [vehicleValue, setVehicleValue] = useState("");
  const [repairCost, setRepairCost] = useState("");
  const [deductible, setDeductible] = useState("");

  const [claimType, setClaimType] = useState("");
  const [payoutAmount, setPayoutAmount] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const handleCalculate = () => {
    setErrorMessage("");
    setClaimType("");
    setPayoutAmount(null);

    const vehicle = parseFloat(vehicleValue);
    const repair = parseFloat(repairCost);
    const ded = parseFloat(deductible);

    if (isNaN(vehicle) || isNaN(repair) || isNaN(ded)) {
      setErrorMessage("Please enter a valid number in all fields.");
      return;
    }

    if (vehicle <= 0) {
      setErrorMessage("Vehicle value must be greater than 0.");
      return;
    }

    if (repair < 0) {
      setErrorMessage("Repair cost cannot be negative.");
      return;
    }

    if (ded < 0) {
      setErrorMessage("Deductible cannot be negative.");
      return;
    }

    let calculatedClaimType = "";
    let calculatedPayout = 0;
    let payoutBase = 0;

    if (repair >= vehicle) {
      calculatedClaimType = "Total Loss";
      payoutBase = vehicle;

      if (ded > vehicle) {
        calculatedPayout = 0;
      } else {
        calculatedPayout = vehicle - ded;
      }
    } else {
      calculatedClaimType = "Repairable";
      payoutBase = repair;

      if (ded > repair) {
        calculatedPayout = 0;
      } else {
        calculatedPayout = repair - ded;
      }
    }

    if (calculatedPayout < 0) {
      calculatedPayout = 0;
    }

    setClaimType(calculatedClaimType);
    setPayoutAmount(calculatedPayout);
  };

  const handleReset = () => {
    setVehicleValue("");
    setRepairCost("");
    setDeductible("");
    setClaimType("");
    setPayoutAmount(null);
    setErrorMessage("");
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Claims Estimate Calculator</h1>
      <p className="app-subtitle">
        Enter the claim details below to estimate whether a vehicle is repairable
        or a total loss.
      </p>

      <div className="form-group">
        <label>Vehicle Value</label>
        <input
          type="number"
          value={vehicleValue}
          onChange={(e) => setVehicleValue(e.target.value)}
          placeholder="Enter vehicle value"
        />
      </div>

      <div className="form-group">
        <label>Repair Cost</label>
        <input
          type="number"
          value={repairCost}
          onChange={(e) => setRepairCost(e.target.value)}
          placeholder="Enter repair cost"
        />
      </div>

      <div className="form-group">
        <label>Deductible</label>
        <input
          type="number"
          value={deductible}
          onChange={(e) => setDeductible(e.target.value)}
          placeholder="Enter deductible"
        />
      </div>

      <div className="button-row">
        <button className="calculate-button" onClick={handleCalculate}>
          Calculate Claim
        </button>

        <button className="reset-button" onClick={handleReset}>
          Reset
        </button>
      </div>

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {claimType && payoutAmount !== null && (
        <div className="results-box">
          <h2>Claim Estimate Results</h2>
          <p>
            Based on the values entered, this claim is currently estimated as:
            <strong> {claimType}</strong>
          </p>
          <p>Vehicle Value: {formatCurrency(Number(vehicleValue))}</p>
          <p>Repair Cost: {formatCurrency(Number(repairCost))}</p>
          <p>Deductible: {formatCurrency(Number(deductible))}</p>
          <p>Estimated Payout: {formatCurrency(payoutAmount)}</p>
        </div>
      )}

      <div className="disclaimer-box">
        <h3>Important Note</h3>
        <p>
          This is a simplified calculator for educational and portfolio purposes.
          It does not account for more complex claim factors such as vehicle
          upgrades, maintenance history, market adjustments, taxes, fees, or
          policy-specific rules that may affect a final payout decision.
        </p>
      </div>
    </div>
  );
}

export default App;