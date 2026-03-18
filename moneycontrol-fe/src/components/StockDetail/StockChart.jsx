// src/components/StockChart.jsx
import React, { useEffect, useRef } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { createChart } from "lightweight-charts";

const StockChart = ({ chartType = "line", chartData = [], showMA = false }) => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  // Simple Moving Average
  const calculateMA = (data, period = 3) => {
    return data.map((d, i) => {
      const start = Math.max(0, i - period + 1);
      const slice = data.slice(start, i + 1);
      const sum = slice.reduce((acc, val) => acc + val.close, 0);
      return { time: d.time, value: sum / slice.length };
    });
  };

  useEffect(() => {
    if (chartType !== "candlestick" || !chartData.length) return;
    if (!chartRef.current) return;

    // Remove previous chart
    if (chartInstanceRef.current) {
      try {
        chartInstanceRef.current.remove();
      } catch {}
      chartInstanceRef.current = null;
    }

    const container = chartRef.current;
    const width = container.clientWidth;
    if (!width) return;

    const chart = createChart(container, {
      width,
      height: 400,
      layout: { backgroundColor: "#ffffff", textColor: "#000000" },
      grid: { vertLines: { color: "#eee" }, horzLines: { color: "#eee" } },
      crosshair: { mode: 1 },
    });

    chartInstanceRef.current = chart;

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#26a69a",
      downColor: "#ef5350",
      borderVisible: false,
      wickUpColor: "#26a69a",
      wickDownColor: "#ef5350",
    });

    // Ensure time format is string YYYY-MM-DD
    const formattedData = chartData.map(d => ({
      time: d.time.toString(),
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    candleSeries.setData(formattedData);

    if (showMA) {
      const maSeries = chart.addLineSeries({ color: "#007bff", lineWidth: 2 });
      maSeries.setData(calculateMA(formattedData));
    }

    // Handle window resize
    const handleResize = () => {
      if (chartRef.current && chartInstanceRef.current) {
        chartInstanceRef.current.applyOptions({ width: chartRef.current.clientWidth });
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      try {
        chartInstanceRef.current && chartInstanceRef.current.remove();
      } catch {}
      chartInstanceRef.current = null;
    };
  }, [chartType, chartData, showMA]);

  // Line chart rendering
  if (chartType === "line") {
    const lineData = chartData.map(d => ({ time: d.time.toString(), close: d.close }));
    return (
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={lineData}>
          <CartesianGrid stroke="#f5f5f5" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="close" stroke="#007bff" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return <div ref={chartRef} style={{ width: "100%", height: "400px" }} />;
};

export default StockChart;
