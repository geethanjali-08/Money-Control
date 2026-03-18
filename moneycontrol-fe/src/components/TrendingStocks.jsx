import React, { useEffect, useState } from "react";
import api from "../api/api"; 

const TrendingStocks = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    api.get("/trending")
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.trending || [];
        setStocks(data);
      })
      .catch(err => console.error(err));
  }, []);

  if (!stocks.length) return <p className="container my-4">No trending stocks</p>;

  return (
    <div className="container my-4">
      <h3>Trending Stocks</h3>
      <div className="d-flex overflow-auto">
        {Array.isArray(stocks) && stocks.map(stock => (
          <div className="card p-3 me-3" key={stock.ticker} style={{ minWidth: "150px" }}>
            <h6>{stock.ticker}</h6>
            <p>{stock.price}</p>
            <div className="bg-light" style={{ height: "50px" }}>Sparkline</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingStocks;
