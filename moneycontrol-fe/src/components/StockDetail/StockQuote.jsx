// src/components/StockQuote.jsx
import React from "react";

const StockQuote = ({ stock }) => {
  return (
    <div className="card p-3 mb-3">
      <h4>{stock.name} ({stock.symbol})</h4>
      <h2 className={stock.change >= 0 ? "text-success" : "text-danger"}>
        ₹{stock.price.toFixed(2)} ({stock.change >= 0 ? "+" : ""}{stock.change}%)
      </h2>
      <div className="d-flex justify-content-between mt-3">
        <div>Market Cap: {stock.marketCap}</div>
        <div>P/E: {stock.peRatio}</div>
        <div>52W High/Low: {stock.high52}/{stock.low52}</div>
      </div>
      <div className="mt-2">Volume: {stock.volume}</div>
    </div>
  );
};

export default StockQuote;
