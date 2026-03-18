// src/pages/StockDetailPage.jsx
import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  ListGroup,
  Button,
  ButtonGroup,
  Modal,
  Form,
  Navbar,
} from "react-bootstrap";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { createChart } from "lightweight-charts";
import NavigationBar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

// const fundamentals = {
//   peRatio: 24.5,
//   marketCap: "1.2T",
//   eps: 6.7,
//   dividendYield: "1.2%",
//   sector: "Technology",
//   exchange: "NASDAQ",
// };


// const news = [
//   { id: 1, title: "Stock XYZ hits new high after earnings beat", link: "#", date: "2025-10-02" },
//   { id: 2, title: "Analysts upgrade Stock XYZ to 'Buy'", link: "#", date: "2025-10-01" },
//   { id: 3, title: "XYZ expands into Asian markets", link: "#", date: "2025-09-30" },
// ];

const StockDetailPage = () => {
  const { id } = useParams();
  console.log("StockDetailPage for ID:", id);
  const [isloading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stock, setStock] = useState({});
  const [fundamentals, setFundamentals] = useState({});
  const [news, setNews] = useState([]); 

  // const stock = {
  //   name: `Stock ${id}`,
  //   symbol: `SYM${id}`,
  //   price: 152.34,
  //   change: +2.45,
  //   changePercent: "+1.63%",
  //   open: 150,
  //   high: 172,
  //   low: 148,
  //   prevClose: 149,
  //   week52High: 180,
  //   week52Low: 120,
  //   volume: "2.5M",
  //   avgVolume: "3M",
  // };

  const [chartType, setChartType] = useState("candlestick");
  const [timeframe, setTimeframe] = useState("1M");
  const [allData, setAllData] = useState([]);
  const [chartData, setChartData] = useState([]);

  const [showMA, setShowMA] = useState(false);
  const [showBB, setShowBB] = useState(false);
  const [showRSI, setShowRSI] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [showMACD, setShowMACD] = useState(false);

  const wrapperRef = useRef(null);
  const candleRef = useRef(null);
  const rsiRef = useRef(null);
  const volumeRef = useRef(null);
  const macdRef = useRef(null);

  const chartInstanceRef = useRef(null);
  const rsiChartRef = useRef(null);
  const volumeChartRef = useRef(null);
  const macdChartRef = useRef(null);

  const [fundFilter, setFundFilter] = useState("all");
  const [newsFilter, setNewsFilter] = useState("30d");

  const [showDemoTrade, setShowDemoTrade] = useState(false);
  const [tradeType, setTradeType] = useState("buy");
  const [tradeQuantity, setTradeQuantity] = useState(1);
  const [ohlcData,setOhlcData] = useState({});
  const [predictedPrice,setPredictedPrice] = useState(null);

  const handleTrade = () => {
    if (!localStorage.getItem("access_token")) {
      alert("Please log in to trade.");
      return;
    }
    const addDemoTrade = async () => {
      try{
        const response = await axios.post(`http://127.0.0.1:8000/api/stock/portfolio/add/${id}/`, {
          stock: stock.id,
          quantity: tradeQuantity,
          type: tradeType
        }, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`
          }
        });
      }
      catch (error){
        console.log(error);
      }
    }
    addDemoTrade();
    alert(`Demo ${tradeType.toUpperCase()} executed for ${tradeQuantity} shares of ${stock.symbol}`);
    setShowDemoTrade(false);
  };

  useEffect(() => {

    const fetchPredictedPrice = async () =>{
      setIsLoading(true);
      try{
        const response = await axios.get(`http://127.0.0.1:8000/api/stock/predict/${id}/`);
        console.log("Fetched predicted price:", response.data);
        setPredictedPrice(response.data.predicted_next_day_price);
      }
      catch (err){
        setError("Failed to fetch predicted price.");
        console.error(err);
      }
    }

    const fetchStockAnalytics = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/stock/analaytics/${id}/`);
        console.log("Fetched stock details:", response.data);
        setStock(response.data);
      }
      catch (err) {
        setError("Failed to fetch stock data.");
        console.error(err);
      }
    };
    
    const fetchFundamentals = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/stock/fundamentals/${id}/`);
        console.log("Fetched stock fundamentals:", response.data);
        setFundamentals(response.data);
      }
      catch (err) {
        setError("Failed to fetch stock fundamentals.");
        console.error(err);
      }
    };

    const fetchNews = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/stock/news/`);
        console.log("Fetched stock news:", response.data);
        setNews(response.data);
      }
      catch (err) {
        setError("Failed to fetch stock news.");
        console.error(err);
      }
    };

    console.log("Fetching OHLC data for stock:", id);
    // const ohlcData = [
    //   { time: "2025-08-25", open: 145, high: 150, low: 143, close: 148, volume: 1200000 },
    //   { time: "2025-08-30", open: 148, high: 152, low: 147, close: 150, volume: 1500000 },
    //   { time: "2025-09-05", open: 150, high: 155, low: 148, close: 152, volume: 800000 },
    //   { time: "2025-09-10", open: 152, high: 158, low: 150, close: 155, volume: 2100000 },
    //   { time: "2025-09-15", open: 155, high: 160, low: 153, close: 158, volume: 1800000 },
    //   { time: "2025-09-20", open: 158, high: 162, low: 157, close: 160, volume: 1300000 },
    //   { time: "2025-09-25", open: 160, high: 165, low: 159, close: 163, volume: 1600000 },
    //   { time: "2025-09-30", open: 163, high: 170, low: 162, close: 168, volume: 2200000 },
    //   { time: "2025-10-04", open: 168, high: 172, low: 166, close: 170, volume: 2400000 },
    // ];
    const fetchOHLCData = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/stock/price-history/${id}/`);
        setChartData(response.data);
      } catch (error) {
        console.error("Error fetching OHLC data:", error);
      }
    };

    fetchPredictedPrice();
    fetchOHLCData();
    fetchStockAnalytics();
    fetchFundamentals();
    fetchNews();
  }, []);

  useEffect(() => {
    if (!allData.length) return;
    const today = new Date(allData[allData.length - 1].time);
    const filterByDays = (days) => {
      const cutoff = new Date(today);
      cutoff.setDate(cutoff.getDate() - days);
      return allData.filter((d) => new Date(d.time) >= cutoff);
    };

    let filteredData;
    switch (timeframe) {
      case "1D": filteredData = filterByDays(1); break;
      case "1W": filteredData = filterByDays(7); break;
      case "1M": filteredData = filterByDays(30); break;
      case "6M": filteredData = filterByDays(180); break;
      case "1Y": filteredData = filterByDays(365); break;
      default: filteredData = allData;
    }
    setChartData(filteredData);
  }, [timeframe, allData]);


  const addWatchlist = async () => {
    if (!localStorage.getItem("access_token")) {
      alert("Please log in to add to watchlist.");
      return;
    }
    try {
      const response = await axios.post(`http://127.0.0.1:8000/api/stock/watchlist/add/${id}/`,
        {},
        {
          headers : {
            authorization : `Bearer ${localStorage.getItem("access_token")}`
          }
        }
      );
      alert(response.data.message);
    } catch (error) {
      console.error("Error adding to watchlist:", error);
      alert("Failed to add to watchlist.");
    }
  };

  const calculateMA = (data, period = 3) => {
    const res = [];
    for (let i = 0; i < data.length; i++) {
      const start = Math.max(0, i - period + 1);
      const window = data.slice(start, i + 1);
      const sum = window.reduce((s, x) => s + x.close, 0);
      res.push({ time: data[i].time, value: sum / window.length });
    }
    return res;
  };

  const calculateBollinger = (data, period = 20, k = 2) => {
    const middle = calculateMA(data, period);
    const upper = [];
    const lower = [];
    for (let i = 0; i < data.length; i++) {
      const start = Math.max(0, i - period + 1);
      const window = data.slice(start, i + 1);
      const mean = window.reduce((s, x) => s + x.close, 0) / window.length;
      const variance = window.reduce((s, x) => s + Math.pow(x.close - mean, 2), 0) / window.length;
      const sd = Math.sqrt(variance);
      upper.push({ time: data[i].time, value: mean + k * sd });
      lower.push({ time: data[i].time, value: mean - k * sd });
    }
    return { middle, upper, lower };
  };

  const calculateRSI = (data, period = 14) => {
    const prices = data.map((d) => d.close);
    const rsi = new Array(prices.length).fill(null);
    let gains = 0;
    let losses = 0;
    for (let i = 1; i <= Math.min(period, prices.length - 1); i++) {
      const change = prices[i] - prices[i - 1];
      if (change >= 0) gains += change;
      else losses += -change;
    }
    let avgGain = gains / period || 0;
    let avgLoss = losses / period || 0;
    for (let i = period; i < prices.length; i++) {
      if (i > period) {
        const change = prices[i] - prices[i - 1];
        avgGain = (avgGain * (period - 1) + Math.max(0, change)) / period;
        avgLoss = (avgLoss * (period - 1) + Math.max(0, -change)) / period;
      }
      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      rsi[i] = 100 - 100 / (1 + rs);
    }
    return rsi.map((v, i) => ({ time: data[i].time, value: v ?? 50 }));
  };

  const ema = (values, period) => {
    const k = 2 / (period + 1);
    const out = [];
    for (let i = 0; i < values.length; i++) {
      if (i === 0) out.push(values[i]);
      else out.push(values[i] * k + out[i - 1] * (1 - k));
    }
    return out;
  };

  const calculateMACD = (data, short = 12, long = 26, signal = 9) => {
    const prices = data.map((d) => d.close);
    const emaShort = ema(prices, short);
    const emaLong = ema(prices, long);
    const macdLine = prices.map((_, i) => emaShort[i] - emaLong[i]);
    const signalLine = ema(macdLine, signal);
    const hist = macdLine.map((v, i) => v - (signalLine[i] ?? 0));
    return {
      macd: macdLine.map((v, i) => ({ time: data[i].time, value: v })),
      signal: signalLine.map((v, i) => ({ time: data[i].time, value: v ?? 0 })),
      hist: hist.map((v, i) => ({ time: data[i].time, value: v })),
    };
  };

  useEffect(() => {
    if (chartType !== "candlestick" || !candleRef.current) {
      if (chartInstanceRef.current) { try { chartInstanceRef.current.remove(); } catch {} chartInstanceRef.current = null; }
      if (rsiChartRef.current) { try { rsiChartRef.current.remove(); } catch {} rsiChartRef.current = null; }
      if (volumeChartRef.current) { try { volumeChartRef.current.remove(); } catch {} volumeChartRef.current = null; }
      if (macdChartRef.current) { try { macdChartRef.current.remove(); } catch {} macdChartRef.current = null; }
      return;
    }

    candleRef.current.innerHTML = "";
    if (rsiRef.current) rsiRef.current.innerHTML = "";
    if (volumeRef.current) volumeRef.current.innerHTML = "";
    if (macdRef.current) macdRef.current.innerHTML = "";

    const baseHeight = 360;
    const extraHeight = (showRSI ? 150 : 0) + (showVolume ? 120 : 0) + (showMACD ? 140 : 0);
    const chartHeight = baseHeight + extraHeight;

    const chart = createChart(candleRef.current, {
      width: candleRef.current.clientWidth,
      height: chartHeight,
      layout: { background: { color: "#fff" }, textColor: "#000" },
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
    candleSeries.setData(chartData);

    if (showMA) {
      const maData = calculateMA(chartData, 3).map((p) => ({ time: p.time, value: p.value }));
      const maSeries = chart.addLineSeries({ color: "#007bff", lineWidth: 2 });
      maSeries.setData(maData);
    }

    if (showBB) {
      const { upper, middle, lower } = calculateBollinger(chartData, Math.min(20, chartData.length), 2);
      const upperSeries = chart.addLineSeries({ color: "#9c27b0", lineWidth: 1 });
      const middleSeries = chart.addLineSeries({ color: "#ff9800", lineWidth: 1, lineStyle: 2 });
      const lowerSeries = chart.addLineSeries({ color: "#9c27b0", lineWidth: 1 });
      upperSeries.setData(upper);
      middleSeries.setData(middle);
      lowerSeries.setData(lower);
    }

    if (showRSI && rsiRef.current) {
      rsiRef.current.innerHTML = "";
      const rChart = createChart(rsiRef.current, {
        width: candleRef.current.clientWidth,
        height: 150,
        layout: { background: { color: "#fafafa" }, textColor: "#000" },
        grid: { vertLines: { color: "#eee" }, horzLines: { color: "#eee" } },
      });
      rsiChartRef.current = rChart;
      const rsiSeries = rChart.addLineSeries({ color: "#3f51b5", lineWidth: 1.5 });
      rsiSeries.setData(calculateRSI(chartData, Math.min(14, Math.max(2, Math.floor(chartData.length / 2)))));
    }

    if (showVolume && volumeRef.current) {
      volumeRef.current.innerHTML = "";
      const vChart = createChart(volumeRef.current, {
        width: candleRef.current.clientWidth,
        height: 120,
        layout: { background: { color: "#fff" }, textColor: "#000" },
        grid: { vertLines: { color: "#eee" }, horzLines: { color: "#eee" } },
      });
      volumeChartRef.current = vChart;
      const hist = vChart.addHistogramSeries({
        priceFormat: { type: "volume" },
        priceScaleId: "",
        scaleMargins: { top: 0.8, bottom: 0 },
      });
      const histData = chartData.map((d) => ({
        time: d.time,
        value: d.volume,
        color: d.close >= d.open ? "#26a69a" : "#ef5350",
      }));
      hist.setData(histData);
    }

    if (showMACD && macdRef.current) {
      macdRef.current.innerHTML = "";
      const mChart = createChart(macdRef.current, {
        width: candleRef.current.clientWidth,
        height: 140,
        layout: { background: { color: "#fafafa" }, textColor: "#000" },
        grid: { vertLines: { color: "#eee" }, horzLines: { color: "#eee" } },
      });
      macdChartRef.current = mChart;
      const { macd, signal, hist } = calculateMACD(chartData);
      const macdLine = mChart.addLineSeries({ color: "#3f51b5", lineWidth: 1.5 });
      const signalLine = mChart.addLineSeries({ color: "#ff9800", lineWidth: 1 });
      const histSeries = mChart.addHistogramSeries({ color: "#666", priceFormat: { type: "volume" }, priceScaleId: "" });
      macdLine.setData(macd);
      signalLine.setData(signal);
      histSeries.setData(hist);
    }

    const handleResize = () => {
      try {
        if (chartInstanceRef.current && candleRef.current) chartInstanceRef.current.applyOptions({ width: candleRef.current.clientWidth });
        if (rsiChartRef.current && rsiRef.current) rsiChartRef.current.applyOptions({ width: candleRef.current.clientWidth });
        if (volumeChartRef.current && volumeRef.current) volumeChartRef.current.applyOptions({ width: candleRef.current.clientWidth });
        if (macdChartRef.current && macdRef.current) macdChartRef.current.applyOptions({ width: candleRef.current.clientWidth });
      } catch {}
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      try { chart.remove(); } catch {}
      try { rsiChartRef.current && rsiChartRef.current.remove(); } catch {}
      try { volumeChartRef.current && volumeChartRef.current.remove(); } catch {}
      try { macdChartRef.current && macdChartRef.current.remove(); } catch {}
      chartInstanceRef.current = null;
      rsiChartRef.current = null;
      volumeChartRef.current = null;
      macdChartRef.current = null;
    };
  }, [chartType, chartData, showMA, showBB, showRSI, showVolume, showMACD]);

  const resetZoom = () => {
    if (chartInstanceRef.current) { try { chartInstanceRef.current.timeScale().fitContent(); } catch {} }
    if (rsiChartRef.current) { try { rsiChartRef.current.timeScale().fitContent(); } catch {} }
    if (volumeChartRef.current) { try { volumeChartRef.current.timeScale().fitContent(); } catch {} }
    if (macdChartRef.current) { try { macdChartRef.current.timeScale().fitContent(); } catch {} }
  };

  const toggleFullscreen = async () => {
    if (!wrapperRef.current) return;
    if (!document.fullscreenElement) {
      try {
        await wrapperRef.current.requestFullscreen();
        setTimeout(() => {
          if (chartInstanceRef.current && candleRef.current) chartInstanceRef.current.applyOptions({ width: candleRef.current.clientWidth });
          if (rsiChartRef.current && rsiRef.current) rsiChartRef.current.applyOptions({ width: candleRef.current.clientWidth });
          if (volumeChartRef.current && volumeRef.current) volumeChartRef.current.applyOptions({ width: candleRef.current.clientWidth });
          if (macdChartRef.current && macdRef.current) macdChartRef.current.applyOptions({ width: candleRef.current.clientWidth });
        }, 250);
      } catch { console.error("fullscreen failed"); }
    } else { try { await document.exitFullscreen(); } catch {} }
  };

  const filteredFundamentals = Object.entries(fundamentals).filter(([key]) => {
    if (fundFilter === "all") return true;
    if (fundFilter === "ratios") return key === "peRatio" || key === "eps";
    if (fundFilter === "dividend") return key === "dividendYield";
    if (fundFilter === "others") return key === "marketCap" || key === "sector" || key === "exchange";
    return true;
  });

  const filteredNews = news.filter((n) => {
    const newsDate = new Date(n.date);
    const today = new Date();
    if (newsFilter === "7d") return newsDate >= new Date(today.setDate(today.getDate() - 7));
    if (newsFilter === "30d") return newsDate >= new Date(today.setDate(today.getDate() - 30));
    return true;
  });

  return (
  <Container className="mt-4">
    <Navbar></Navbar>

    {/* Quote Section */}
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <Row className="align-items-center">
          <Col>
            <h3>{stock.name} ({stock.symbol})</h3>
            <h5 style={{ color: stock.change >= 0 ? "green" : "red" }}>
              {console.log(typeof stock.change)}
              {stock.price} ({stock.change !== undefined ? stock.change.toFixed(3) : "-"} ~{stock.changePercent}%)
            </h5>
            <h6 style={{ color: "orange" }}>
              Predicted Price: {predictedPrice !== null ? predictedPrice.toFixed(2) : "Loading..."}
            </h6>
          </Col>
          <Col className="text-end">
            <Button variant="primary" className="me-2" onClick={() => addWatchlist()}>
              Add to Watchlist
            </Button>
            <Button variant="success" onClick={() => setShowDemoTrade(true)}>
              Demo Trade
            </Button>
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={3}><strong>Open:</strong> {stock.open}</Col>
          <Col md={3}><strong>High:</strong> {stock.high}</Col>
          <Col md={3}><strong>Low:</strong> {stock.low}</Col>
          <Col md={3}><strong>Prev Close:</strong> {stock.prevClose}</Col>
        </Row>

        <Row className="mt-2">
          <Col md={3}><strong>52W High:</strong> {stock.week52High}</Col>
          <Col md={3}><strong>52W Low:</strong> {stock.week52Low}</Col>
          <Col md={3}><strong>Volume:</strong> {stock.volume}</Col>
          <Col md={3}><strong>Avg Volume:</strong> {stock.avgVolume}</Col>
        </Row>
      </Card.Body>
    </Card>

    {/* Chart Section */}
    <Card className="mb-4 shadow-sm" ref={wrapperRef}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Stock Chart</h5>
          <div className="d-flex gap-2 align-items-center">
            <ButtonGroup>
              <Button size="sm" variant={chartType === "line" ? "primary" : "outline-primary"} onClick={() => setChartType("line")}>Line</Button>
              <Button size="sm" variant={chartType === "candlestick" ? "primary" : "outline-primary"} onClick={() => setChartType("candlestick")}>Candlestick</Button>
            </ButtonGroup>

            {chartType === "candlestick" && (
              <>
                <Button size="sm" variant={showMA ? "info" : "outline-info"} onClick={() => setShowMA((v) => !v)}>📈 MA</Button>
                <Button size="sm" variant={showBB ? "dark" : "outline-dark"} onClick={() => setShowBB((v) => !v)}>➿ BB</Button>
                <Button size="sm" variant={showRSI ? "warning" : "outline-warning"} onClick={() => setShowRSI((v) => !v)}>📊 RSI</Button>
                <Button size="sm" variant={showVolume ? "secondary" : "outline-secondary"} onClick={() => setShowVolume((v) => !v)}>📥 Volume</Button>
                <Button size="sm" variant={showMACD ? "primary" : "outline-primary"} onClick={() => setShowMACD((v) => !v)}>📉 MACD</Button>
                <Button size="sm" variant="outline-secondary" onClick={() => resetZoom()}>🔄 Reset Zoom</Button>
                <Button size="sm" variant="outline-primary" onClick={() => toggleFullscreen()}>⤢ Fullscreen</Button>
              </>
            )}
          </div>
        </div>

        <ButtonGroup className="mb-3">
          {["1D", "1W", "1M", "6M", "1Y"].map((tf) => (
            <Button key={tf} size="sm" variant={timeframe === tf ? "secondary" : "outline-secondary"} onClick={() => setTimeframe(tf)}>{tf}</Button>
          ))}
        </ButtonGroup>

        {chartType === "line" ? (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData.map(d => ({ time: d.time, close: d.close }))}>
              <CartesianGrid stroke="#f5f5f5" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="close" stroke="#007bff" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <>
            <div ref={candleRef} style={{ width: "100%", height: showRSI || showVolume || showMACD ? "520px" : "360px" }} />
            <div style={{ marginTop: 8 }}>
              {showRSI && <div ref={rsiRef} style={{ width: "100%", height: 150 }} />}
              {showVolume && <div ref={volumeRef} style={{ width: "100%", height: 120, marginTop: 8 }} />}
              {showMACD && <div ref={macdRef} style={{ width: "100%", height: 140, marginTop: 8 }} />}
            </div>
          </>
        )}
      </Card.Body>
    </Card>

    {/* Fundamentals Section */}
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h5>Fundamentals</h5>
        <ButtonGroup className="mb-3">
          {["all", "ratios", "dividend", "others"].map((f) => (
            <Button key={f} size="sm" variant={fundFilter === f ? "secondary" : "outline-secondary"} onClick={() => setFundFilter(f)}>
              {f.toUpperCase()}
            </Button>
          ))}
        </ButtonGroup>
        <Row>
          {filteredFundamentals.map(([key, value], idx) => (
            <Col md={4} key={idx}>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <strong>{key.replace(/([A-Z])/g, " $1")}:</strong> {value}
                </ListGroup.Item>
              </ListGroup>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>

    {/* News Section */}
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h5>Related News</h5>
        <ButtonGroup className="mb-3">
          {["7d", "30d", "all"].map((f) => (
            <Button key={f} size="sm" variant={newsFilter === f ? "secondary" : "outline-secondary"} onClick={() => setNewsFilter(f)}>
              {f.toUpperCase()}
            </Button>
          ))}
        </ButtonGroup>
        <ListGroup>
          {filteredNews.map((news) => (
            <ListGroup.Item key={news.id}>
              <a href={news.link} target="_blank" rel="noopener noreferrer">{news.title}</a>
              <div className="text-muted" style={{ fontSize: "0.85rem" }}>{news.date}</div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>

    {/* Demo Trade Modal */}
    <Modal show={showDemoTrade} onHide={() => setShowDemoTrade(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Demo Trade - {stock.symbol}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Trade Type</Form.Label>
            <Form.Select value={tradeType} onChange={(e) => setTradeType(e.target.value)}>
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Quantity</Form.Label>
            <Form.Control type="number" min={1} value={tradeQuantity} onChange={(e) => setTradeQuantity(Number(e.target.value))} />
          </Form.Group>
          <Button variant="success" onClick={handleTrade}>Execute Demo Trade</Button>
        </Form>
      </Modal.Body>
    </Modal>

    <Footer></Footer>
  </Container>
);
};
export default StockDetailPage;
