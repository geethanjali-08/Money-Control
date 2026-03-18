import React, { useEffect, useState } from "react";
import axios from "axios";
import api from "../api/api"; 

const Portfolio = ({ isLoggedIn }) => {
  const [portfolio, setPortfolio] = useState(null);

//   useEffect(() => {
//     if (isLoggedIn) {
//       axios.get("/api/portfolio") // Replace with real API
//         .then(res => setPortfolio(res.data))
//         .catch(err => console.error(err));
//     }
//   }, [isLoggedIn]);
    useEffect(() => {
    if (isLoggedIn) {
      api.get("/portfolio")
        .then(res => setPortfolio(res.data))
        .catch(err => console.error(err));
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <div className="container my-4"><div className="alert alert-info">Login to view your Portfolio</div></div>;
  }

  if (!portfolio) return <div className="container my-4">Loading Portfolio...</div>;

  return (
    <div className="container my-4">
      <h3>Portfolio Snapshot</h3>
      <div className="card p-3">
        <p>Total Value: <strong>{portfolio.totalValue}</strong></p>
        <p>Daily P&L: <strong className={portfolio.dailyPL >= 0 ? "text-success" : "text-danger"}>{portfolio.dailyPL}</strong></p>
        <div className="bg-light" style={{height:"150px"}}>Pie Chart Placeholder</div>
      </div>
    </div>
  );
};

export default Portfolio;
