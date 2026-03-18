import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparklines, SparklinesLine } from "react-sparklines";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { decryptWithPrivateKey } from "../utils/decryption";

const WatchlistTable = () => {
  const navigate = useNavigate();
  const [stocks, setStocks] = useState([]);
  const [sortBy, setSortBy] = useState(null);

  // Safe decryption function that throws on failure
  const safeDecrypt = (value) => {
    try {
      return decryptWithPrivateKey(value);
    } catch (err) {
      console.error("Decryption failed:", err);
      throw new Error("Invalid private key");
    }
  };

  // Fetch watchlist
  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/stock/watchlist/all/",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
        const data = await response.json();
        setStocks(data);
      } catch (error) {
        console.error("Error fetching watchlist:", error);
      }
    };

    fetchWatchlist();
  }, []);

  // Toggle favorite
  const toggleFavorite = async (id) => {
    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/stock/watchlist/favorite/${id}/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      const updatedStock = response.data;
      setStocks((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, favorite: updatedStock.favorite } : s
        )
      );
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  // Remove stock
  const removeStock = async (id) => {
    try {
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/stock/watchlist/delete/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      if (response.status === 200 || response.status === 204) {
        setStocks((prev) => prev.filter((s) => s.id !== id));
      }
    } catch (error) {
      console.error("Error removing stock:", error);
    }
  };

  // Attempt decryption before rendering, redirect if it fails
  try {
    stocks.forEach((stock) => {
      safeDecrypt(stock.name);
      safeDecrypt(stock.price);
    });
  } catch (err) {
    // Invalid private key, redirect to login
    navigate("/login");
    return null; // stop rendering
  }

  // Sort stocks
  const sortedStocks = [...stocks].sort((a, b) => {
    if (a.favorite && !b.favorite) return -1;
    if (!a.favorite && b.favorite) return 1;
    if (!sortBy) return 0;

    if (sortBy === "name")
      return safeDecrypt(a.name).localeCompare(safeDecrypt(b.name));
    if (sortBy === "price")
      return Number(safeDecrypt(b.price)) - Number(safeDecrypt(a.price));
    if (sortBy === "change") return b.change - a.change;
    return 0;
  });

  return (
    <div className="container mt-4">
      <h3 className="mb-3">📈 My Watchlist</h3>

      {/* Sorting Buttons */}
      <div className="mb-3">
        <button className="btn btn-outline-primary me-2" onClick={() => setSortBy("name")}>
          Sort by Name
        </button>
        <button className="btn btn-outline-success me-2" onClick={() => setSortBy("price")}>
          Sort by Price
        </button>
        <button className="btn btn-outline-warning" onClick={() => setSortBy("change")}>
          Sort by Change
        </button>
      </div>

      {/* Watchlist Table */}
      <table className="table table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>⭐ Favorite</th>
            <th>Name</th>
            <th>Price (₹)</th>
            <th>Change (%)</th>
            <th>Trend</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedStocks.map((stock) => {
            const decryptedName = safeDecrypt(stock.name);
            const decryptedPrice = safeDecrypt(stock.price);

            return (
              <tr
                key={stock.id}
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/stock/${stock.id}`)}
              >
                {/* Favorite Star */}
                <td
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(stock.id);
                  }}
                >
                  {stock.favorite ? "⭐" : "☆"}
                </td>

                <td>{decryptedName}</td>
                <td>₹{decryptedPrice}</td>
                <td className={stock.change >= 0 ? "text-success" : "text-danger"}>
                  {stock.change}%
                </td>
                <td>
                  <Sparklines data={stock.history} width={100} height={30}>
                    <SparklinesLine color={stock.change >= 0 ? "green" : "red"} />
                  </Sparklines>
                </td>

                {/* Remove button */}
                <td
                  onClick={(e) => {
                    e.stopPropagation();
                    removeStock(stock.id);
                  }}
                >
                  <button className="btn btn-sm btn-danger">Remove</button>
                </td>
              </tr>
            );
          })}

          {sortedStocks.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No stocks in watchlist.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default WatchlistTable;
