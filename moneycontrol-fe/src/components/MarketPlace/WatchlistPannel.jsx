import React from "react";

const watchlistData = [
  { name: "Sensex", value: "60,234.56", change: "+123.45", percent: "+0.21%", positive: true },
  { name: "Nifty 50", value: "17,890.12", change: "-56.78", percent: "-0.32%", positive: false },
  { name: "Nifty Bank", value: "40,567.89", change: "+345.67", percent: "+0.86%", positive: true },
  { name: "Nifty IT", value: "30,123.45", change: "-123.45", percent: "-0.41%", positive: false },
  { name: "BSE Smallcap", value: "25,678.90", change: "+234.56", percent: "+0.92%", positive: true },
];

const WatchlistPannel = () => {
  return (
    <div className="card shadow-sm rounded-3 p-3 mb-3">
      <h6 className="fw-bold mb-3">Watchlist</h6>
      {watchlistData.map((item, idx) => (
        <div key={idx} className="d-flex justify-content-between mb-2">
          <span>{item.name}</span>
          <span className={item.positive ? "text-success" : "text-danger"}>
            {item.value} ({item.percent})
          </span>
        </div>
      ))}
    </div>
  );
};

export default WatchlistPannel;
