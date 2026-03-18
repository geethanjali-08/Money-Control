import React from "react";


import IndicesTable from "../components/MarketPlace/IndicesTable";
import SensexOverview from "../components/MarketPlace/SensexOverview";
import IndicatorsNews from "../components/MarketPlace/IndicatorsNews";

import WatchlistPannel from "../components/MarketPlace/WatchlistPannel";
import NavbarNew from "../components/MarketPlace/NavbarNew";
import Footer from "../components/Footer";

function MarketsPage() {
  return (
    <div>
      <NavbarNew></NavbarNew>
      <div className="container-fluid mt-4">
        <div className="row">
          {/* Left Sidebar */}
          <div className="col-md-2">
            <WatchlistPannel />
          </div>

          {/* Center Indices */}
          <div className="col-md-6">
            <IndicesTable />
          </div>

          {/* Right Section */}
          <div className="col-md-4">
            <SensexOverview />
            <IndicatorsNews />
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default MarketsPage;
