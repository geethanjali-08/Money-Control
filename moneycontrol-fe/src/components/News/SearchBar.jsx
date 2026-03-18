import React from "react";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="mb-3">
      <div className="input-group">
        <span className="input-group-text bg-white border-end-0">
          🔍
        </span>
        <input
          type="text"
          className="form-control border-start-0"
          placeholder="Search news..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    </div>
  );
};

export default SearchBar;
