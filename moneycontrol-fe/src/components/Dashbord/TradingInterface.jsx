import React, { useState } from "react";
import { Card, Form, Button, Row, Col, Alert } from "react-bootstrap";

const TradingInterface = ({ portfolio, setPortfolio, cashBalance, setCashBalance }) => {
  const [stockName, setStockName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState(null);

  const handleBuy = () => {
    const totalCost = quantity * price;
    if (totalCost > cashBalance) {
      setMessage({ type: "danger", text: "Insufficient cash balance!" });
      return;
    }

    const existing = portfolio.find((item) => item.stock === stockName);
    if (existing) {
      existing.quantity += Number(quantity);
      existing.value += totalCost;
    } else {
      portfolio.push({ id: portfolio.length + 1, stock: stockName, quantity: Number(quantity), price: Number(price), value: totalCost });
    }

    setPortfolio([...portfolio]);
    setCashBalance(cashBalance - totalCost);
    setMessage({ type: "success", text: `Bought ${quantity} shares of ${stockName}` });
    resetForm();
  };

  const handleSell = () => {
    const existing = portfolio.find((item) => item.stock === stockName);
    if (!existing || existing.quantity < quantity) {
      setMessage({ type: "danger", text: "Not enough shares to sell!" });
      return;
    }

    existing.quantity -= Number(quantity);
    existing.value -= quantity * price;
    if (existing.quantity === 0) {
      setPortfolio(portfolio.filter((item) => item.stock !== stockName));
    } else {
      setPortfolio([...portfolio]);
    }

    setCashBalance(cashBalance + quantity * price);
    setMessage({ type: "success", text: `Sold ${quantity} shares of ${stockName}` });
    resetForm();
  };

  const resetForm = () => {
    setStockName("");
    setQuantity("");
    setPrice("");
  };

  return (
    <Card className="my-4">
      <Card.Body>
        <Card.Title>Trading Interface</Card.Title>
        {message && <Alert variant={message.type}>{message.text}</Alert>}
        <Form>
          <Row>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Stock Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="TCS / INFY"
                  value={stockName}
                  onChange={(e) => setStockName(e.target.value.toUpperCase())}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Price per Share</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="₹"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3} className="d-flex align-items-end">
              <Button variant="success" className="me-2" onClick={handleBuy}>
                Buy
              </Button>
              <Button variant="danger" onClick={handleSell}>
                Sell
              </Button>
            </Col>
          </Row>
        </Form>
        <p className="mt-2">Cash Balance: ₹{cashBalance}</p>
      </Card.Body>
    </Card>
  );
};

export default TradingInterface;
