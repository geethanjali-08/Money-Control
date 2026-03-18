// src/components/StockNews.jsx
import React from "react";

const StockNews = ({ news }) => {
  return (
    <div className="card p-3 mb-3">
      <h5 className="mb-3">Latest News</h5>
      <ul className="list-group list-group-flush">
        {news.map((item, index) => (
          <li className="list-group-item" key={index}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
            <small className="text-muted d-block">{item.date}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StockNews;
