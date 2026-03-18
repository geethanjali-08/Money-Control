import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Card, Row, Col } from "react-bootstrap";
import TrendingNews from "./TrendingNews";

const NewsDetailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { news } = location.state || {};

  if (!news)
    return <p className="text-center mt-5 fs-4">No news data available.</p>;

  // Dummy related news (top 3 trending news excluding current)
  const relatedNews = [
    { id: 101, title: "Market Analysis Today", snippet: "Markets showed mixed trends...", date: "Oct 3, 2025", image: "https://via.placeholder.com/150?text=News+101", url: "#" },
    { id: 102, title: "Tech Stocks Update", snippet: "Tech companies continue to rally...", date: "Oct 2, 2025", image: "https://via.placeholder.com/150?text=News+102", url: "#" },
    { id: 103, title: "Mutual Fund Insights", snippet: "Investors pour into mutual funds...", date: "Oct 1, 2025", image: "https://via.placeholder.com/150?text=News+103", url: "#" },
  ];

  return (
    <div className="container mt-4">
      {/* Back Button */}
      <Button
        variant="outline-primary"
        className="mb-3"
        onClick={() => navigate(-1)}
      >
        &larr; Back to News
      </Button>

      {/* Main Article */}
      <Card className="shadow-sm p-4 mb-4">
        <h1 className="fw-bold mb-3">{news.title}</h1>
        <p className="text-muted mb-3">
          {news.date} | {news.source}
        </p>
        {news.image && (
          <img
            src={news.image}
            alt={news.title}
            className="img-fluid rounded mb-4"
            style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
          />
        )}
        <p className="fs-5 mb-4">{news.snippet}</p>
        {news.url && (
          <a
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-secondary"
          >
            Read Original Article
          </a>
        )}
      </Card>

      {/* Related News Section */}
      <h4 className="mb-3 fw-bold">Related News</h4>
      <Row>
        {relatedNews.map((item) => (
          <Col md={4} key={item.id} className="mb-3">
            <Card className="h-100 shadow-sm hover-shadow">
              {item.image && (
                <Card.Img
                  variant="top"
                  src={item.image}
                  style={{ height: "150px", objectFit: "cover" }}
                />
              )}
              <Card.Body>
                <Card.Title className="fs-6 fw-bold">{item.title}</Card.Title>
                <Card.Text className="text-truncate">{item.snippet}</Card.Text>
                <a href={item.url} className="text-primary small">
                  Read more
                </a>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default NewsDetailPage;
