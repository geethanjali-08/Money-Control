// src/components/DemoTradeModal.jsx
import React from "react";
import { Modal, Form, Button } from "react-bootstrap";

const DemoTradeModal = ({ show, onHide, stockSymbol, tradeType, setTradeType, tradeQuantity, setTradeQuantity, onExecute }) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>Demo Trade - {stockSymbol}</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Trade Type</Form.Label>
          <Form.Select value={tradeType} onChange={(e) => setTradeType(e.target.value)}>
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Quantity</Form.Label>
          <Form.Control type="number" min={1} value={tradeQuantity} onChange={(e) => setTradeQuantity(Number(e.target.value))} />
        </Form.Group>
        <Button variant="success" onClick={onExecute}>Execute Demo Trade</Button>
      </Form>
    </Modal.Body>
  </Modal>
);

export default DemoTradeModal;
