import React from "react";
import { Table, Button, Badge } from "react-bootstrap";
import { Sparklines, SparklinesLine } from "react-sparklines";
import { useNavigate } from "react-router-dom";
import { decryptWithPrivateKey } from "../../utils/decryption"; // adjust path if needed

const PortfolioTable = ({ portfolio, handleRemove }) => {
  const navigate = useNavigate();

  // Safe decryption
  const safeDecrypt = (value) => {
    try {
      return decryptWithPrivateKey(value);
    } catch (err) {
      console.error("Decryption failed:", err);
      return "N/A"; // fallback
    }
  };

  const handleStockClick = (id) => {
    navigate(`/stocks/${id}`); // Navigate to stock detail page
  };

  return (
    <div className="p-3 bg-light rounded shadow-sm">
      <h4 className="mb-3 text-center text-primary fw-semibold">📊 My Portfolio</h4>

      <Table striped bordered hover responsive className="align-middle text-center">
        <thead className="table-primary">
          <tr>
            <th>#</th>
            <th>Stock</th>
            <th>Quantity</th>
            <th>Price Bought</th>
            <th>Current Price</th>
            <th>Total Value</th>
            <th>Change</th>
            <th>Trend</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {portfolio.length > 0 ? (
            portfolio.map((item, index) => {
              const decryptedStock = safeDecrypt(item.stock);
              const decryptedQuantity = Number(safeDecrypt(item.quantity));
              const decryptedPriceBought = Number(safeDecrypt(item.priceBought));
              const decryptedCurrentPrice = Number(safeDecrypt(item.currentPrice));
              const decryptedTotalValue = Number(safeDecrypt(item.value));
              const decryptedChange = Number(safeDecrypt(item.change));

              return (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td
                    className="fw-semibold text-dark cursor-pointer"
                    style={{ textDecoration: "underline" }}
                    onClick={() => handleStockClick(item.id)}
                  >
                    {decryptedStock}
                  </td>
                  <td>
                    <Badge bg="info" pill>
                      {decryptedQuantity}
                    </Badge>
                  </td>
                  <td className="text-success">
                    ₹{decryptedPriceBought.toLocaleString("en-IN")}
                  </td>
                  <td className="text-success">
                    ₹{decryptedCurrentPrice.toLocaleString("en-IN")}
                  </td>
                  <td className="fw-bold text-primary">
                    ₹{decryptedTotalValue.toLocaleString("en-IN")}
                  </td>
                  <td className={decryptedChange >= 0 ? "text-success fw-bold" : "text-danger fw-bold"}>
                    {decryptedChange}%
                  </td>
                  <td>
                    <Sparklines data={item.history} width={100} height={30}>
                      <SparklinesLine color={decryptedChange >= 0 ? "green" : "red"} />
                    </Sparklines>
                  </td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => handleRemove(item.id)}>
                      Sell
                    </Button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="9" className="text-center text-muted py-4">
                No stocks in your portfolio yet.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default PortfolioTable;
