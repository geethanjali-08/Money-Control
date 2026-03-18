import React from "react";
import WatchlistTable from "../components/WatchlistTable";
import NavigationBar from "../components/Navbar";
import Footer from "../components/Footer";

const WatchlistPage = () => {
  return (
    <div>
        <NavigationBar></NavigationBar>
      <WatchlistTable />
      <Footer></Footer>
    </div>
  );
};

export default WatchlistPage;
