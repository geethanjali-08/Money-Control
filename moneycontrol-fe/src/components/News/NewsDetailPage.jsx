import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Card, Row, Col } from "react-bootstrap";

const NewsDetailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { news } = location.state || {};

  if (!news)
    return <p className="text-center mt-5 fs-4">No news data available.</p>;

  // Dummy related news excluding current news
  // const relatedNews = [
  //   {
  //     id: 101,
  //     title: "Market Analysis Today",
  //     snippet: "Markets showed mixed trends...",
  //     date: "Oct 3, 2025",
  //     image: "https://via.placeholder.com/150?text=News+101",
  //   },
  //   {
  //     id: 102,
  //     title: "Tech Stocks Update",
  //     snippet: "Tech companies continue to rally...",
  //     date: "Oct 2, 2025",
  //     image: "https://via.placeholder.com/150?text=News+102",
  //   },
  //   {
  //     id: 103,
  //     title: "Mutual Fund Insights",
  //     snippet: "Investors pour into mutual funds...",
  //     date: "Oct 1, 2025",
  //     image: "https://via.placeholder.com/150?text=News+103",
  //   },
  // ];
  const [relatedNews, setRelatedNews] = useState([]);

  useEffect(() => {
    const fetchRelatedNews = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/stock/news/');
        const data = await response.json();
        const filteredNews = data.filter(item => item.id !== news.id);
        setRelatedNews(filteredNews);
      } catch (error) {
        console.error("Error fetching related news:", error);
      }
    };

    fetchRelatedNews();
  }, [news.id]);

  // Function to navigate to another news detail page
  const handleNavigateToNews = (newsItem) => {
    navigate(`/news/${newsItem.id}`, { state: { news: newsItem } });
  };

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
      <Card className="shadow-sm p-4 mb-5">
        <h1 className="fw-bold mb-3">{news.title}</h1>
        <p className="text-muted mb-3">
          {news.date} | {news.source}
        </p>

        {news.image && (
          <img
            src={`http://localhost:8000${news.image}`}
            alt={news.title}
            className="img-fluid rounded mb-4"
            style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
          />
        )}

        <p className="fs-5 mb-4">{news.description}</p>

        {/* Original Article Button */}
        {news.url && (
          <a
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-secondary mt-3"
            style={{
              display: "inline-block",
              maxWidth: "200px",
              textAlign: "center",
            }}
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
            <Card
              className="h-100 shadow-sm hover-shadow"
              style={{ cursor: "pointer" }}
              onClick={() => handleNavigateToNews(item)}
            >
              {item.image && (
                <Card.Img
                  variant="top"
                  src={`http://localhost:8000${item.image}`}
                  style={{ height: "150px", objectFit: "cover" }}
                />
              )}
              <Card.Body>
                <Card.Title className="fs-6 fw-bold">{item.title}</Card.Title>
                <Card.Text className="text-truncate">{item.snippet}</Card.Text>
                <p className="text-muted small">{item.date}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default NewsDetailPage;
