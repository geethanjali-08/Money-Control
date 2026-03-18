// src/components/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, NavDropdown, Button, Image } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const NavigationBar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Check for access token
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm mb-3">
      <Container>
        <Navbar.Brand as={Link} to="/home">
          Money Control
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/market">Market</Nav.Link>
            <Nav.Link as={Link} to="/stocks">Stocks</Nav.Link>
            <Nav.Link as={Link} to="/news">News</Nav.Link>
            {isLoggedIn && <Nav.Link as={Link} to="/watchlist">Watchlist</Nav.Link>}
          </Nav>

          <Nav>
            {!isLoggedIn ? (
              <Button variant="outline-primary" as={Link} to="/login">
                Sign In
              </Button>
            ) : (
              <NavDropdown
                title={
                  <Image
                    src="/default-avatar.jpeg"
                    roundedCircle
                    width="30"
                    height="30"
                    alt="Profile"
                  />
                }
                id="basic-nav-dropdown"
                align="end"
              >
                <NavDropdown.Item onClick={handleDashboard}>
                  Dashboard
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
