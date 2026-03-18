import React from "react";

const TrendingNews = ({ trending }) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h6 className="card-title">Trending News</h6>
        <ul className="list-group list-group-flush">
          {trending.map((item) => (
            <li key={item.id} className="list-group-item border-0 px-0 py-1">
              {item.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TrendingNews;
