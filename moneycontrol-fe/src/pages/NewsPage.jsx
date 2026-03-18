import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import TopNavbar from "../components/News/Navbar";
import NewsCategoryMenu from "../components/News/NewsCategoryMenu";
import TrendingNews from "../components/News/TrendingNews";
import NewsFeed from "../components/News/NewsFeed";
import RightSidebar from "../components/News/RightSidebar";
import Footer from "../components/Footer";
import axios from "axios";

const categories = [
  "All",
  "Finance",
  "Market",
  "Economy",
  "Commodities",
  "Forex",
  "Tech",
  "IPO",
  "Mutual Funds",
  "Personal Finance",
];

const NewsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    // Replace with real login logic
    setIsLoggedIn(true);
  };

  // Dummy news data
  const [allNews, setAllNews] = useState([]);
  // const [allNews] = useState([
  //   {
  //     id: 1,
  //     title: "Stock Market Hits Record Highs",
  //     snippet: "The Indian stock market reached all-time highs today...",
  //     date: "Oct 4, 2025",
  //     source: "MoneyControl",
  //     category: "Market",
  //     image: "https://via.placeholder.com/150?text=News+1",
  //     url: "#",
  //   },
  //   {
  //     id: 2,
  //     title: "New IPO Launches This Week",
  //     snippet: "Several new companies are going public this week...",
  //     date: "Oct 3, 2025",
  //     source: "MoneyControl",
  //     category: "IPO",
  //     image: "https://via.placeholder.com/150?text=News+2",
  //     url: "#",
  //   },
  //   {
  //     id: 3,
  //     title: "Forex Market Update",
  //     snippet: "The USD-INR pair continues its volatility...",
  //     date: "Oct 4, 2025",
  //     source: "MoneyControl",
  //     category: "Forex",
  //     image: "https://via.placeholder.com/150?text=News+3",
  //     url: "#",
  //   },
  //   {
  //     id: 4,
  //     title: "Tech Stocks Rally on Earnings",
  //     snippet: "Major tech companies beat quarterly earnings estimates...",
  //     date: "Oct 2, 2025",
  //     source: "MoneyControl",
  //     category: "Tech",
  //     image: "https://via.placeholder.com/150?text=News+4",
  //     url: "#",
  //   },
  //   {
  //     id: 5,
  //     title: "Mutual Funds See Record Investments",
  //     snippet: "Investors are flocking to mutual funds this quarter...",
  //     date: "Oct 1, 2025",
  //     source: "MoneyControl",
  //     category: "Mutual Funds",
  //     image: "https://via.placeholder.com/150?text=News+5",
  //     url: "#",
  //   },
  //   {
  //     id: 6,
  //     title: "Commodities Prices Rise Amid Global Tensions",
  //     snippet: "Gold and crude oil prices have surged this week...",
  //     date: "Oct 4, 2025",
  //     source: "MoneyControl",
  //     category: "Commodities",
  //     image: "https://via.placeholder.com/150?text=News+6",
  //     url: "#",
  //   },
  //   {
  //     id: 7,
  //     title: "Personal Finance Tips for Millennials",
  //     snippet: "Smart saving and investment tips for young professionals...",
  //     date: "Oct 3, 2025",
  //     source: "MoneyControl",
  //     category: "Personal Finance",
  //     image: "https://via.placeholder.com/150?text=News+7",
  //     url: "#",
  //   },
  // ]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/stock/news/all/");
        setAllNews(response.data);
        console.log("Fetched news:", response.data);
      } catch (err) {
        console.error("Failed to fetch news:", err);
      }
    };

    fetchNews();
  }, []);


  // Filter by selected category
  const filteredByCategory =
    selectedCategory === "All"
      ? allNews
      : allNews.filter((news) => news.category === selectedCategory);

  // Filter by search query
  const filteredNews = filteredByCategory.filter((news) =>
    news.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Top 5 trending news
  const trendingNews = allNews.slice(0, 5);

  return (
    <>
      <TopNavbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isLoggedIn={isLoggedIn}
        handleLogin={handleLogin}
      />

      <div className="container mt-3">
        {/* Page Header */}
        <div className="mb-3">
          <h2 className="fw-bold">Latest Finance & Market News</h2>
          <p className="text-muted">
            Stay updated with the latest news in finance, stocks, and economy.
          </p>
        </div>

        <NewsCategoryMenu
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="row">
          {/* Main Content */}
          <div className="col-lg-8">
            <TrendingNews trending={trendingNews} />
            <NewsFeed newsList={filteredNews} />
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4">
            <RightSidebar />
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default NewsPage;
