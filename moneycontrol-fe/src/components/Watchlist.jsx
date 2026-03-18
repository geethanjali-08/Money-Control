import React, { useEffect, useState } from "react";
import { Spinner, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import api from "../api/api";
import axios from "axios";

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWatchlist = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:8000/api/stock/watchlist/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      setWatchlist(res.data);
    } catch (err) {
      console.error("Error fetching watchlist:", err);
      setError("Failed to load your watchlist. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const removeFromWatchlist = async (id) => {
    try {
      await api.delete(`/watchlist/${id}/`);
      setWatchlist((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error removing from watchlist:", err);
    }
  };

  if (loading)
    return (
      <div className="container text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading your watchlist...</p>
      </div>
    );

  if (error)
    return (
      <div className="container text-center my-5 text-danger">
        <p>{error}</p>
      </div>
    );

  if (!watchlist.length)
    return (
      <div className="container text-center my-5">
        <p className="text-muted">Your watchlist is empty.</p>
        <Button variant="primary" as={Link} to="/stocks">
          Browse Stocks
        </Button>
      </div>
    );

  return (
    <div className="container my-5">
      <h3 className="mb-4 fw-semibold">Your Watchlist</h3>
      <div className="row g-4">
        {watchlist.map((stock) => (
          <div key={stock.id} className="col-md-4 col-lg-3">
            <Card className="h-100 shadow-sm border-0 rounded-3">
              <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Card.Title className="mb-0 fs-5 text-primary">
                      {stock.ticker}
                    </Card.Title>
                    <span
                      className={`badge ${
                        stock.change >= 0 ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {stock.change >= 0 ? "▲" : "▼"} {Math.abs(stock.change)}%
                    </span>
                  </div>

                  <Card.Text className="fw-bold fs-6 mb-1">
                    ₹{stock.price?.toLocaleString() ?? "N/A"}
                  </Card.Text>
                  <Card.Text className="text-muted small">
                    {stock.name || "Unknown Company"}
                  </Card.Text>
                </div>

                <div className="mt-3 d-flex justify-content-between align-items-center">
                  <Button
                    as={Link}
                    to={`/stock/${stock.ticker}`}
                    variant="outline-primary"
                    size="sm"
                  >
                    View
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => removeFromWatchlist(stock.id)}
                  >
                    Remove
                  </Button>
                </div>
              </Card.Body>

              <Card.Footer className="text-center small text-muted">
                Updated just now
              </Card.Footer>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watchlist;
