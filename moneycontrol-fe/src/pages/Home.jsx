// src/App.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css"; // We'll add custom CSS here

import MarketMovers from "../components/MarketMovers";
import NewsFeed from "../components/NewsFeed";
import Watchlist from "../components/Watchlist";
import MarketOverview from "../components/MarketOverview";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <div className="home-bg text-dark">
      <Navbar></Navbar>

      {/* Main Container */}
      <div className="container my-5">
        {/* Market Overview */}
        <section className="mb-5 py-4 section-card shadow-sm rounded bg-white">
          <h4 className="fw-bold mb-3">Market Overview</h4>
          <MarketOverview />
        </section>

        {/* Market Movers + Personalize Card */}
        <section className="row mb-5 g-3 align-items-start">
        <div className="col-lg-8">
            <section className="section-card shadow-sm rounded bg-white p-3">
            <h4 className="fw-bold mb-3">Market Movers</h4>
            <MarketMovers />
            </section>
        </div>
        <div className="col-lg-4 d-flex justify-content-center">
            <div className="card shadow-sm text-center hover-shadow transition" style={{ maxWidth: "100%", minHeight: "220px", maxHeight: "260px" }}>
            <div className="card-body d-flex flex-column justify-content-center">
                <h5 className="card-title fw-bold">Personalize Your Dashboard</h5>
                <p className="text-muted small mb-3">
                Create a watchlist and track your portfolio performance.
                </p>
                <button className="btn btn-primary mt-auto">Sign Up for Free</button>
            </div>
            </div>
        </div>
        </section>

        {/* Latest News */}
        <section className="mb-5 py-4 section-card shadow-sm rounded bg-white">
          <h4 className="fw-bold mb-3">Latest News</h4>
          <NewsFeed />
        </section>

        {/* Watchlist */}
        <section className="mb-5 py-4 section-card shadow-sm rounded bg-white">
          <h4 className="fw-bold mb-3">My Watchlist</h4>
          <Watchlist />
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-light py-4 mt-5">
        <div className="container row">
          <div className="col-md-3 mb-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li>Markets</li>
              <li>News</li>
              <li>Portfolio</li>
              <li>Watchlist</li>
            </ul>
          </div>
          <div className="col-md-6 mb-3">
            <h6 className="fw-bold">Disclaimer</h6>
            <p className="small">
              Not financial advice. All information provided is for educational purposes only. 
              Consult with a qualified professional before making any financial decisions.
            </p>
          </div>
          <div className="col-md-3 mb-3">
            <h6 className="fw-bold">Connect</h6>
            <ul className="list-unstyled small">
              <li>About Us</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="text-center small mt-3">
          © 2024 FinanceClone. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;
