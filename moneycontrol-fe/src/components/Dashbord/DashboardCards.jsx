import React from "react";
import { Card, Row, Col } from "react-bootstrap";

const DashboardCards = ({ cashBalance, invested, profitLoss, netWorth }) => {
  return (
    <Row className="my-3">
      <Col md={3}>
        <Card className="text-center">
          <Card.Body>
            <Card.Title>Net Worth</Card.Title>
            <Card.Text>₹{netWorth}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3}>
        <Card className="text-center">
          <Card.Body>
            <Card.Title>Invested</Card.Title>
            <Card.Text>₹{invested}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3}>
        <Card className="text-center">
          <Card.Body>
            <Card.Title>Profit / Loss</Card.Title>
            <Card.Text>₹{profitLoss}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3}>
        <Card className="text-center">
          <Card.Body>
            <Card.Title>Cash Balance</Card.Title>
            <Card.Text>₹{cashBalance}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default DashboardCards;
