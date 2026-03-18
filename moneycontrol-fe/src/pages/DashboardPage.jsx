import React, { useState, useEffect } from "react";
import { Button, Card, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import PortfolioTable from "../components/Dashbord/PortfolioTable";
import MarketSnapshot from "../components/Dashbord/MarketSnapshot";
import TradingInterface from "../components/Dashbord/TradingInterface";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/Dashbord/DashboardCards";
import Footer from "../components/Footer";
import axios from "axios";

const DashboardPage = () => {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [portfolio, setPortfolio] = useState([]);
  const [cashBalance, setCashBalance] = useState(5000000);

  const [invested,setInvested] = useState(0); 
  const [profitLoss,setProfitLoss] = useState(0);
  const [netWorth,setNetWorth] = useState(0);

  const handleRemove = async (id) => {
    try {
      const response = await axios.delete(`http://127.0.0.1:8000/api/stock/portfolio/sell/${id}/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`, 
        },
      });

      if (response.status === 204) {
        setPortfolio((prev) => prev.filter((item) => item.id !== id));
      } else {
        console.error("Failed to remove item");
      }
    } catch (error) {
      console.error("Error removing stock:", error);
    }
  };



  const handleDemoAccess = () => {
    setIsLoggedIn(true);
  };

  
  useEffect(() => {
    const token = localStorage.getItem("access_token"); // Replace with your token key
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }

    const fetchPortfolio = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/stock/portfolio/', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`
          }
        });
        setPortfolio(response.data);
      } catch (error) {
        console.error("Error fetching portfolio:", error);
      }
    };

    const fetchDetails = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/stock/portfolio/', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`
          }
        });
        
      }
      catch (error) {
        console.error("Error fetching details:", error);
      }
    };

    const fetchDashbordDetail = async () => {
      try{
        const response = await axios.get('http://localhost:8000/api/stock/portfolio/detail/', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`
          }
        });
        setInvested(response.data.invested);
        setProfitLoss(response.data.profitLoss);
        setNetWorth(response.data.networth);
        setCashBalance(response.data.cashBalance);
      }
      catch (error) {
        console.error("Error fetching dashboard details:", error);
      }
    }
        

    fetchPortfolio();
    // fetchDetails();
    fetchDashbordDetail();
  }, []);

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} />

      {!isLoggedIn ? (
        <Container
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "80vh" }}
        >
          <Card
            className="p-4 text-center shadow-lg rounded-4"
            style={{ maxWidth: "450px", width: "100%" }}
          >
            <Card.Body>
              <h3 className="text-primary mb-3 fw-bold">🔐 Access Restricted</h3>
              <p className="text-muted mb-4">
                Please <span className="fw-semibold">log in</span> to view your portfolio and trading dashboard.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate("/login")}
                >
                  Go to Login
                </Button>
                
              </div>
            </Card.Body>
          </Card>
        </Container>
      ) : (
        <div className="container my-4">
          <DashboardCards
            cashBalance={cashBalance}
            invested={invested}
            profitLoss={profitLoss}
            netWorth={netWorth}
          />
          <MarketSnapshot />
          <TradingInterface
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            cashBalance={cashBalance}
            setCashBalance={setCashBalance}
          />
          <h4 className="my-3 text-primary fw-bold">📈 My Portfolio</h4>
          <PortfolioTable portfolio={portfolio} handleRemove={handleRemove} />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default DashboardPage;
