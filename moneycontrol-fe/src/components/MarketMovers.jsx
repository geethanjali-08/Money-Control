import React, { useState, useEffect } from "react";
import axios from "axios";

const MarketMovers = () => {
  const [activeTab, setActiveTab] = useState("gainers");
  const [data, setData] = useState({ gainers: [], losers: [], active: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:8000/api/stock/marketMovers/"); // your DRF endpoint
        setData(res.data || { gainers: [], losers: [], active: [] });
        console.log("Fetched market movers:", res.data);
      } catch (error) {
        console.error("Error fetching market movers:", error);
        setData({ gainers: [], losers: [], active: [] });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const moversList = data[activeTab] || [];

  const tabColors = {
    gainers: "success",
    losers: "danger",
    active: "primary",
  };

  return (
    <div className="container my-5">
      <h4 className="fw-bold mb-4 text-dark">📊 Market Movers</h4>

      {/* Tabs */}
      <ul className="nav nav-pills mb-4">
        {["gainers", "losers", "active"].map((tab) => (
          <li className="nav-item me-2" key={tab}>
            <button
              className={`nav-link ${
                activeTab === tab ? `active bg-${tabColors[tab]} text-white` : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "gainers"
                ? "🚀 Top Gainers"
                : tab === "losers"
                ? "📉 Top Losers"
                : "🔥 Most Active"}
            </button>
          </li>
        ))}
      </ul>

      {/* Content */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : moversList.length === 0 ? (
        <p className="text-muted">No market movers found</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {moversList.map((stock) => (
            <div className="col" key={stock.ticker}>
              <div className="card h-100 border-0 shadow-lg">
                <div
                  className={`card-header text-white fw-bold text-center bg-gradient bg-${tabColors[activeTab]}`}
                >
                  {stock.ticker}
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title text-dark mb-2">
                    ₹{stock.latest_price.price.toLocaleString()}
                  </h5>
                  <span
                    className={`badge rounded-pill px-3 py-2 ${
                      stock.latest_price.change >= 0 ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {stock.latest_price.change >= 0 ? "▲" : "▼"}{" "}
                    {stock.latest_price.change}%
                  </span>
                </div>
                <div className="card-footer text-muted small text-center">
                  Updated {new Date(stock.latest_price.updated_at).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MarketMovers;
