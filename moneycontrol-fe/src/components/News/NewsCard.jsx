import React from "react";
import { useNavigate } from "react-router-dom";

const NewsCard = ({ news }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navigate to news detail page with news ID
    navigate(`/news/${news.id}`, { state: { news } });
  };

  return (
    <div
      className="card mb-3 shadow-sm news-card hover-shadow"
      style={{ cursor: "pointer" }}
      onClick={handleClick}
    >
      <div className="row g-0">
        <div className="col-md-4">
          <img
            src={`http://localhost:8000${news.image}`}
            className="img-fluid rounded-start"
            alt={news.title}
          />
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">{news.title}</h5>
            <p className="card-text text-truncate">{news.description}</p>
            <p className="card-text">
              <small className="text-muted">
                {news.date} | {news.source}
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
