import React from "react";

const SortingControls = ({ onSort }) => {
  return (
    <div className="d-flex justify-content-end mb-3">
      <select
        className="form-select w-auto"
        onChange={(e) => onSort(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="priceAsc">Price ↑</option>
        <option value="priceDesc">Price ↓</option>
        <option value="changeAsc">% Change ↑</option>
        <option value="changeDesc">% Change ↓</option>
        <option value="marketCapAsc">Market Cap ↑</option>
        <option value="marketCapDesc">Market Cap ↓</option>
      </select>
    </div>
  );
};

export default SortingControls;
