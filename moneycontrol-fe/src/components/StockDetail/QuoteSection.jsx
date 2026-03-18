// src/components/QuoteSection.jsx
import React from "react";
import { Card, Row, Col, Button } from "react-bootstrap";

const QuoteSection = ({ stock, onAddWatchlist, onDemoTrade }) => (
  <Card className="mb-4 shadow-sm">
    <Card.Body>
      <Row className="align-items-center">
        <Col>
          <h3>{stock.name} ({stock.symbol})</h3>
          <h5 style={{ color: stock.change >= 0 ? "green" : "red" }}>
            ${stock.price} ({stock.change} {stock.changePercent})
          </h5>
        </Col>
        <Col className="text-end">
          <Button variant="primary" className="me-2" onClick={onAddWatchlist}>Add to Watchlist</Button>
          <Button variant="success" onClick={onDemoTrade}>Demo Trade</Button>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col md={3}><strong>Open:</strong> {stock.open}</Col>
        <Col md={3}><strong>High:</strong> {stock.high}</Col>
        <Col md={3}><strong>Low:</strong> {stock.low}</Col>
        <Col md={3}><strong>Prev Close:</strong> {stock.prevClose}</Col>
      </Row>
      <Row className="mt-2">
        <Col md={3}><strong>52W High:</strong> {stock.week52High}</Col>
        <Col md={3}><strong>52W Low:</strong> {stock.week52Low}</Col>
        <Col md={3}><strong>Volume:</strong> {stock.volume}</Col>
        <Col md={3}><strong>Avg Volume:</strong> {stock.avgVolume}</Col>
      </Row>
    </Card.Body>
  </Card>
);

export default QuoteSection;
