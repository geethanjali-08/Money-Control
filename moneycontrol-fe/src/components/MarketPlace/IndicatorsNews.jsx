import React from "react";

const IndicatorsNews = () => {
  return (
    <>
      <div className="card shadow-sm rounded-3 p-3 mb-3">
        <h6 className="fw-bold mb-3">Economic Indicators</h6>
        <div><strong>GDP Growth:</strong> 7.2%</div>
        <div><strong>Inflation Rate:</strong> 5.5%</div>
        <div><strong>Interest Rate:</strong> 6.0%</div>
      </div>

      <div className="card shadow-sm rounded-3 p-3">
        <h6 className="fw-bold mb-3">Market News</h6>
        <ul className="list-unstyled">
          <li className="mb-2">Indian markets trade higher amid global optimism</li>
          <li className="mb-2">Tech stocks lead gains as Nifty IT surges</li>
          <li className="mb-2">RBI maintains status quo on interest rates</li>
        </ul>
      </div>
    </>
  );
};

export default IndicatorsNews;
