import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import axios from "axios";

const SensexOverview = () => {
  const [time,setTime]=useState(["9 AM", "11 AM", "1 PM", "5 PM"]);
  const [price,setPrice]=useState([60000, 60300, 60100, 60250]);

  useEffect(() =>{
    const fetchData=async()=>{
      try{
        const response=await axios.get("http://localhost:8000/api/stock/sensex/");
        const data=response.data;
        const times=data.map(item=>item.time);
        const prices=data.map(item=>item.price);
        setTime(times);
        setPrice(prices);

      }
      catch(error){
        console.error("Error fetching Sensex data:", error);
      }
    }
    fetchData();
  },[])
  
  const data = {
    labels: time,
    datasets: [
      {
        label: "Sensex",
        data: price,
        borderColor: "#0d6efd",
        fill: false,
        tension: 0.3,
      },
    ],
  };

  const options = {
    plugins: { legend: { display: false } },
    scales: { y: { display: true }, x: { display: true } },
  };

  return (
    <div className="card shadow-sm rounded-3 p-3 mb-3">
      <h5 className="fw-bold text-primary">
        60,234.56 <span className="text-success">+123.45 (+0.21%)</span>
      </h5>
      <div className="btn-group mb-3">
        <button className="btn btn-sm btn-outline-secondary">1D</button>
        <button className="btn btn-sm btn-outline-secondary">1W</button>
        <button className="btn btn-sm btn-outline-secondary">1M</button>
        <button className="btn btn-sm btn-outline-secondary">3M</button>
        <button className="btn btn-sm btn-outline-secondary">1Y</button>
      </div>
      <Line data={data} options={options} height={150} />
    </div>
  );
};

export default SensexOverview;
