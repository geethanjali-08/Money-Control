// src/components/StockFundamentals.jsx
import React from "react";

const StockFundamentals = ({ fundamentals }) => {
  return (
    <div className="card p-3 mb-3">
      <h5 className="mb-3">Fundamentals</h5>
      <div className="row">
        {Object.entries(fundamentals).map(([key, value]) => (
          <div className="col-md-4 mb-2" key={key}>
            <strong>{key}</strong>: {value}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StockFundamentals;
