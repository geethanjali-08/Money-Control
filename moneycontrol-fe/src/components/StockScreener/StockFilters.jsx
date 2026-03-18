import React from "react";

const StockFilters = ({ onFilter }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Construct filter object based on current input
    onFilter((prevFilters) => ({
      ...prevFilters,
      [name]: value === "" ? null : value,
    }));
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Filter Stocks</h5>
      <div className="row g-2">
        <div className="col-md-3">
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Name"
            onChange={(e) => onFilter({ name: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="minPrice"
            className="form-control"
            placeholder="Min Price"
            onChange={(e) => onFilter({ minPrice: e.target.value ? parseFloat(e.target.value) : null })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="maxPrice"
            className="form-control"
            placeholder="Max Price"
            onChange={(e) => onFilter({ maxPrice: e.target.value ? parseFloat(e.target.value) : null })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="minChange"
            className="form-control"
            placeholder="Min Change"
            onChange={(e) => onFilter({ minChange: e.target.value ? parseFloat(e.target.value) : null })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="maxChange"
            className="form-control"
            placeholder="Max Change"
            onChange={(e) => onFilter({ maxChange: e.target.value ? parseFloat(e.target.value) : null })}
          />
        </div>
        <div className="col-md-2 mt-2">
          <input
            type="number"
            name="minMarketCap"
            className="form-control"
            placeholder="Min Market Cap"
            onChange={(e) => onFilter({ minMarketCap: e.target.value ? parseFloat(e.target.value) : null })}
          />
        </div>
        <div className="col-md-2 mt-2">
          <input
            type="number"
            name="maxMarketCap"
            className="form-control"
            placeholder="Max Market Cap"
            onChange={(e) => onFilter({ maxMarketCap: e.target.value ? parseFloat(e.target.value) : null })}
          />
        </div>
      </div>
    </div>
  );
};

export default StockFilters;
