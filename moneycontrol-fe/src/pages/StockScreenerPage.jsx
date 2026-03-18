import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SortingControls from "../components/StockScreener/SortingControls";
import StockTable from "../components/StockScreener/StockTable";
import Footer from "../components/Footer";
import StockFilters from "../components/StockScreener/StockFilters";
import  axios  from "axios";

const StockScreenerPage = () => {
  const navigate = useNavigate();

  // Original stock data
  // const [allStocks] = useState([
  //   { id: 1, name: "Reliance Industries", price: 2500.5, change: 1.2, marketCap: 1500 },
  //   { id: 2, name: "TCS", price: 3500.2, change: -0.8, marketCap: 1200 },
  //   { id: 3, name: "Infosys", price: 1600.75, change: 2.5, marketCap: 900 },
  //   { id: 4, name: "HDFC Bank", price: 1450.4, change: -1.0, marketCap: 1100 },
  //   { id: 5, name: "ICICI Bank", price: 930.3, change: 0.5, marketCap: 800 },
  //   { id: 6, name: "Bharti Airtel", price: 820.1, change: -0.2, marketCap: 700 },
  //   { id: 7, name: "Asian Paints", price: 3100.9, change: 1.8, marketCap: 600 },
  //   { id: 8, name: "HUL", price: 2700.15, change: -0.4, marketCap: 650 },
  //   { id: 9, name: "Kotak Mahindra Bank", price: 1800.55, change: 1.0, marketCap: 750 },
  //   { id: 10, name: "SBI", price: 620.25, change: 2.3, marketCap: 950 },
  //   { id: 11, name: "Adani Enterprises", price: 2400.1, change: -1.5, marketCap: 500 },
  //   { id: 12, name: "Larsen & Toubro", price: 2900.6, change: 0.9, marketCap: 550 },
  //   { id: 13, name: "Wipro", price: 410.4, change: -0.6, marketCap: 300 },
  //   { id: 14, name: "Tech Mahindra", price: 1180.7, change: 1.1, marketCap: 400 },
  //   { id: 15, name: "Maruti Suzuki", price: 9800.2, change: 0.7, marketCap: 1200 },
  // ]);
  const [allStocks,setAllStocks] = useState([]);
  useEffect(() =>{
    const fetchData = async () => {
      try{
        const response=await axios.get("http://localhost:8000/api/stock/list/");
        setAllStocks(response.data);
        console.log("Fetched stock data:", response.data[0]);
      }catch(error){
        console.error("Error fetching stock data:", error);
      }
    };
    fetchData();
    
  },[]);
  useEffect(() => {
    setFilteredStocks(allStocks);
  }, [allStocks]);


  const [filteredStocks, setFilteredStocks] = useState(allStocks);
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const stocksPerPage = 10;

  // ---- Live Filter Handler ----
  const handleFilter = (updatedFilter) => {
    const newFilters = { ...filters, ...updatedFilter };
    setFilters(newFilters);

    let filtered = [...allStocks];

    if (newFilters.name) {
      filtered = filtered.filter((s) =>
        s.name.toLowerCase().includes(newFilters.name.toLowerCase())
      );
    }
    if (newFilters.minPrice != null && newFilters.minPrice !== "")
      filtered = filtered.filter((s) => s.price >= parseFloat(newFilters.minPrice));
    if (newFilters.maxPrice != null && newFilters.maxPrice !== "")
      filtered = filtered.filter((s) => s.price <= parseFloat(newFilters.maxPrice));
    if (newFilters.minChange != null && newFilters.minChange !== "")
      filtered = filtered.filter((s) => s.change >= parseFloat(newFilters.minChange));
    if (newFilters.maxChange != null && newFilters.maxChange !== "")
      filtered = filtered.filter((s) => s.change <= parseFloat(newFilters.maxChange));
    if (newFilters.minMarketCap != null && newFilters.minMarketCap !== "")
      filtered = filtered.filter((s) => s.marketCap >= parseFloat(newFilters.minMarketCap));
    if (newFilters.maxMarketCap != null && newFilters.maxMarketCap !== "")
      filtered = filtered.filter((s) => s.marketCap <= parseFloat(newFilters.maxMarketCap));

    setFilteredStocks(filtered);
    setCurrentPage(1);
  };

  // ---- Sorting ----
  const handleSort = (sortType) => {
    let sortedStocks = [...filteredStocks];
    if (sortType === "priceAsc") sortedStocks.sort((a, b) => a.price - b.price);
    if (sortType === "priceDesc") sortedStocks.sort((a, b) => b.price - a.price);
    if (sortType === "changeAsc") sortedStocks.sort((a, b) => a.change - b.change);
    if (sortType === "changeDesc") sortedStocks.sort((a, b) => b.change - a.change);
    if (sortType === "marketCapAsc") sortedStocks.sort((a, b) => a.marketCap - b.marketCap);
    if (sortType === "marketCapDesc") sortedStocks.sort((a, b) => b.marketCap - a.marketCap);

    setFilteredStocks(sortedStocks);
  };

  // ---- Pagination ----
  const indexOfLastStock = currentPage * stocksPerPage;
  const indexOfFirstStock = indexOfLastStock - stocksPerPage;
  const currentStocks = filteredStocks.slice(indexOfFirstStock, indexOfLastStock);
  const totalPages = Math.ceil(filteredStocks.length / stocksPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // ---- Navigate to Stock Detail ----
  const handleStockClick = (id) => {
    console.log("Navigating to stock detail for ID:", id);
    navigate(`/stock/${id}`);
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-3">Stock List </h2>

        {/* Filters */}
        <StockFilters onFilter={handleFilter} />

        {/* Sorting */}
        <SortingControls onSort={handleSort} />

        {/* Stock Table */}

        <StockTable stocks={currentStocks} onStockClick={handleStockClick} />

        {/* Pagination */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <button
            className="btn btn-outline-primary"
            onClick={handlePrev}
            disabled={currentPage === 1}
          >
            ◀ Prev
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="btn btn-outline-primary"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next ▶
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StockScreenerPage;
