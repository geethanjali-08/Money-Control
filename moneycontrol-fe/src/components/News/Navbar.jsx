// src/components/Navbar.jsx
import React from "react";
import { Navbar, Nav, Container, NavDropdown, Button, Image } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const NavigationBar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm mb-3">
      <Container>
        <Navbar.Brand as={Link} to="/home">
          MyTradingApp
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/market">Market</Nav.Link>
            <Nav.Link as={Link} to="/stocks">Stocks</Nav.Link>
            <Nav.Link as={Link} to="/news">News</Nav.Link>
            <Nav.Link as={Link} to="/watchlist">Watchlist</Nav.Link>
          </Nav>
          <Nav>
            {!user ? (
              <Button variant="outline-primary" as={Link} to="/">
                Sign In
              </Button>
            ) : (
              <NavDropdown
                title={
                  <Image
                    src={user.profileImage || "https://via.placeholder.com/30"}
                    roundedCircle
                    width="30"
                    height="30"
                  />
                }
                id="basic-nav-dropdown"
                align="end"
              >
                <NavDropdown.Item onClick={handleDashboard}>
                  Dashboard
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={onLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
