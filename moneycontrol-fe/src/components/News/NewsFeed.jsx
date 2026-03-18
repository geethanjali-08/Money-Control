import React from "react";
import NewsCard from "./NewsCard";

const NewsFeed = ({ newsList }) => {
  if (!newsList.length) return <p>No news found.</p>;
  return (
    <div>
      {newsList.map((news) => (
        <NewsCard key={news.id} news={news} />
      ))}
    </div>
  );
};

export default NewsFeed;
