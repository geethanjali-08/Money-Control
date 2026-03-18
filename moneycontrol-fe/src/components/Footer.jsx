import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-4">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              {["Markets","Stocks","News","Portfolio","Watchlist"].map(link => (
                <li key={link}><a className="text-light" href="/">{link}</a></li>
              ))}
            </ul>
          </div>
          <div className="col-md-4">
            <h6>Disclaimer</h6>
            <p>Not financial advice</p>
          </div>
          <div className="col-md-4">
            <h6>Contact</h6>
            <ul className="list-unstyled">
              {["About","Privacy"].map(link => <li key={link}><a className="text-light" href="/">{link}</a></li>)}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
