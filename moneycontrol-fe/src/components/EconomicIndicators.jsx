// components/EconomicIndicators.jsx
import React from "react";
import { ListGroup } from "react-bootstrap";

const EconomicIndicators = () => {
  const indicators = [
    { name: "GDP Growth", value: "7.2%" },
    { name: "Inflation Rate", value: "5.5%" },
    { name: "Interest Rate", value: "6.0%" },
  ];

  return (
    <div className="shadow-sm p-3 mb-4 bg-white rounded">
      <h6 className="fw-bold mb-3">Economic Indicators</h6>
      <ListGroup variant="flush">
        {indicators.map((ind, i) => (
          <ListGroup.Item key={i}>
            <strong>{ind.name}</strong>: {ind.value}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default EconomicIndicators;
