import React from 'react';
import { ListGroup } from 'react-bootstrap';
import '../styles/MarketsPage.css';

const news = [
  'Indian markets trade higher amid global cues and investor optimism',
  'Tech stocks lead gains as Nifty IT surges',
  'Inflation remains status quo on expectations and policy stance',
];

export default function MarketNews() {
  return (
    <div className="mt-4 market-news">
      <h5>Market News</h5>
      <ListGroup>
        {news.map((headline, idx) => (
          <ListGroup.Item key={idx}>{headline}</ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
