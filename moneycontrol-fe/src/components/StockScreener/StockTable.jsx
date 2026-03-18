import React from "react";

const StockTable = ({ stocks, onStockClick }) => {
  console.log("Rendering StockTable with stocks:", stocks);
  console.log("id", stocks[0]?.id);
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Change (%)</th>
          <th>Market Cap</th>
        </tr>
      </thead>
      <tbody>
        {stocks.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center">No results found</td>
          </tr>
        ) : (
          stocks.map((stock) => (
            <tr
              key={stock.id}
              style={{ cursor: "pointer" }}
              onClick={() =>{
                console.log("Clicked stock ID:", stock.id);
                onStockClick(stock.id);
              }}
            >
              <td>{stock.name}</td>
              <td>{stock.price}</td>
              <td>{stock.change}</td>
              <td>{stock.marketCap}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default StockTable;
