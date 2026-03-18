// src/components/NewsSection.jsx
import React from "react";
import { Card, ListGroup, ButtonGroup, Button } from "react-bootstrap";

const NewsSection = ({ news, filter, setFilter }) => {
  const filteredNews = news.filter(n => {
    const newsDate = new Date(n.date);
    const today = new Date();
    if (filter === "7d") return newsDate >= new Date(today.setDate(today.getDate() - 7));
    if (filter === "30d") return newsDate >= new Date(today.setDate(today.getDate() - 30));
    return true;
  });

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h5>Related News</h5>
        <ButtonGroup className="mb-3">
          {["7d", "30d", "all"].map(f => (
            <Button key={f} size="sm" variant={filter === f ? "secondary" : "outline-secondary"} onClick={() => setFilter(f)}>
              {f.toUpperCase()}
            </Button>
          ))}
        </ButtonGroup>
        <ListGroup>
          {filteredNews.map(n => (
            <ListGroup.Item key={n.id}>
              <a href={n.link} target="_blank" rel="noopener noreferrer">{n.title}</a>
              <div className="text-muted" style={{ fontSize: "0.85rem" }}>{n.date}</div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default NewsSection;
