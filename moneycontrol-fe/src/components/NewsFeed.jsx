import React, { useEffect, useState } from "react";
import { Spinner, Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

const NewsFeed = () => {
  const [news, setNews] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:8000/api/stock/news/");
        const data = Array.isArray(res.data) ? res.data : [];
        setNews(data);
        setFeatured(data[0] || null);
      } catch (error) {
        console.error("Error fetching news:", error);
        setNews([]);
        setFeatured(null);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading)
    return (
      <div className="container my-4 text-center">
        <Spinner animation="border" variant="primary" />
        <p>Loading news...</p>
      </div>
    );

  if (!news.length)
    return <p className="container my-4 text-center">No news available</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4">Latest News</h3>
      <div className="row">
        {/* News list */}
        <div className="col-md-8">
          {news.map((article, idx) => (
            <Card
              key={idx}
              className="mb-3 shadow-sm hover-shadow"
              style={{ cursor: "pointer" }}
            >
              <Link
                to={`/news/${article.id}`}
                className="text-decoration-none text-dark"
              >
                <Card.Body>
                  <Row>
                    {/* Thumbnail */}
                    {article.image && (
                      <Col xs={4} md={3}>
                        <img
                          src={`http://localhost:8000${article.image}`}
                          alt={article.title || "news"}
                          className="img-fluid rounded"
                          style={{ objectFit: "cover", height: "80px", width: "100%" }}
                        />
                      </Col>
                    )}
                    {/* Text content */}
                    <Col>
                      <Card.Title>{article.title || "No Title"}</Card.Title>
                      <Card.Subtitle className="mb-2 text-muted">
                        {article.source || "Unknown Source"} |{" "}
                        {article.publishedAt
                          ? new Date(article.publishedAt).toLocaleString()
                          : "-"}
                      </Card.Subtitle>
                      <Card.Text>
                        {article.description
                          ? article.description.substring(0, 100) + "..."
                          : ""}
                      </Card.Text>
                    </Col>
                  </Row>
                </Card.Body>
              </Link>
            </Card>
          ))}
        </div>

        {/* Featured news */}
        <div className="col-md-4">
          {featured && (
            <Card className="mb-3 shadow-sm">
              {featured.image && (
                <Link to={`/news/${featured.id}`}>
                  <Card.Img
                    variant="top"
                    src={`http://localhost:8000${featured.image}`}
                    alt={featured.title || "featured"}
                    style={{ objectFit: "cover", height: "220px" }}
                  />
                </Link>
              )}
              <Card.Body>
                <Card.Title>
                  <Link
                    to={`/news/${featured.id}`}
                    className="text-dark text-decoration-none"
                  >
                    {featured.title || "No Title"}
                  </Link>
                </Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {featured.source || "Unknown Source"} |{" "}
                  {featured.publishedAt
                    ? new Date(featured.publishedAt).toLocaleString()
                    : "-"}
                </Card.Subtitle>
                <Card.Text>
                  {featured.description
                    ? featured.description.substring(0, 150) + "..."
                    : ""}
                </Card.Text>
              </Card.Body>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsFeed;
