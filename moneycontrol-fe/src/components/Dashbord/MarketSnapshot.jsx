import React from "react";
import { Card, Row, Col } from "react-bootstrap";

const MarketSnapshot = () => {
  const markets = [
    { name: "SENSEX", value: 66000, change: "+0.5%" },
    { name: "NIFTY", value: 19700, change: "-0.3%" },
  ];

  return (
    <Row className="my-3">
      {markets.map((m, idx) => (
        <Col md={3} key={idx}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>{m.name}</Card.Title>
              <Card.Text>{m.value}</Card.Text>
              <Card.Text>{m.change}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default MarketSnapshot;
