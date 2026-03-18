import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const IndicesTable = () => {
  const [indianIndices, setIndianIndices] = useState([]);
  const [globalIndices, setGlobalIndices] = useState([]);

  useEffect(() =>{
    // Fetch data from API and update state
    const fetchData = async () => {
      try {
        const [indianRes, globalRes] = await Promise.all([
          axios.get("http://localhost:8000/api/stock/indices/indian/"),
          axios.get("http://localhost:8000/api/stock/indices/global/")
        ]);
        setIndianIndices(indianRes.data);
        setGlobalIndices(globalRes.data);
        console.log(indianRes.data);
      } catch (error) {
        console.error("Error fetching indices:", error);
      }
    };
    fetchData();
  },[])


  return (
    <div className="card shadow-sm rounded-3 p-3 mb-3">
      <h6 className="fw-bold">Indian Indices</h6>
      <table className="table table-sm">
        <thead className="text-muted small">
          <tr>
            <th>Index</th><th>Value</th><th>Change</th><th>% Change</th>
          </tr>
        </thead>
        <tbody>
          {indianIndices.map((item, idx) => (
            <tr key={idx}>
              <td>{item.index}</td>
              <td>{item.value}</td>
              <td className={item.positive ? "text-success" : "text-danger"}>{item.change}</td>
              <td className={item.positive ? "text-success" : "text-danger"}>{item.percent}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h6 className="fw-bold mt-4">Global Indices</h6>
      <table className="table table-sm">
        <thead className="text-muted small">
          <tr>
            <th>Index</th><th>Value</th><th>Change</th><th>% Change</th>
          </tr>
        </thead>
        <tbody>
          {globalIndices.map((item, idx) => (
            <tr key={idx}>
              <td>{item.index}</td>
              <td>{item.value}</td>
              <td className={item.positive ? "text-success" : "text-danger"}>{item.change}</td>
              <td className={item.positive ? "text-success" : "text-danger"}>{item.percent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IndicesTable;
