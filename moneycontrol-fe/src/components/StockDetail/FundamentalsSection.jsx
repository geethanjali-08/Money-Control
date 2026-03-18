// src/components/FundamentalsSection.jsx
import React from "react";
import { Card, Row, Col, ListGroup, ButtonGroup, Button } from "react-bootstrap";

const FundamentalsSection = ({ fundamentals, filter, setFilter }) => {
  const filtered = Object.entries(fundamentals).filter(([key]) => {
    if (filter === "all") return true;
    if (filter === "ratios") return key === "peRatio" || key === "eps";
    if (filter === "dividend") return key === "dividendYield";
    if (filter === "others") return key === "marketCap" || key === "sector" || key === "exchange";
    return true;
  });

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h5>Fundamentals</h5>
        <ButtonGroup className="mb-3">
          {["all", "ratios", "dividend", "others"].map(f => (
            <Button key={f} size="sm" variant={filter === f ? "secondary" : "outline-secondary"} onClick={() => setFilter(f)}>
              {f.toUpperCase()}
            </Button>
          ))}
        </ButtonGroup>
        <Row>
          {filtered.map(([key, value], idx) => (
            <Col md={4} key={idx}>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <strong>{key.replace(/([A-Z])/g, " $1")}:</strong> {value}
                </ListGroup.Item>
              </ListGroup>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
};

export default FundamentalsSection;
