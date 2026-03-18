import React from "react";

const RightSidebar = () => {
  return (
    <div>
      <div className="card mb-3 shadow-sm p-3">
        <h6>Market Ticker</h6>
        <ul className="list-group list-group-flush">
          <li className="list-group-item px-0 py-1">Sensex up 0.5%</li>
          <li className="list-group-item px-0 py-1">Nifty down 0.2%</li>
          <li className="list-group-item px-0 py-1">Gold up 0.1%</li>
        </ul>
      </div>
      <div className="card shadow-sm p-3">
        <h6>Stock News</h6>
        <ul className="list-group list-group-flush">
          <li className="list-group-item px-0 py-1">Stock A hits new high</li>
          <li className="list-group-item px-0 py-1">Stock B falls amid market trend</li>
        </ul>
      </div>
    </div>
  );
};

export default RightSidebar;
