import React, { useEffect, useState } from "react";
import { Table, Spinner } from "react-bootstrap";
import axios from "axios";

const IndicesOverview = () => {
  const [indianIndices, setIndianIndices] = useState([]);
  const [globalIndices, setGlobalIndices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchIndices = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8000/api/stock/indices/");
      const data = res.data;
      setIndianIndices(data.indian);
      setGlobalIndices(data.global);
      console.log(data);
    } catch (error) {
      console.error("Error fetching indices:", error);
      setIndianIndices([]);
      setGlobalIndices([]);
    } finally {
      setLoading(false);
    }
  };

  fetchIndices();
}, []);


  const renderTable = (data) => (
    <Table striped hover size="sm">
      <thead>
        <tr>
          <th>Index</th>
          <th>Value</th>
          <th>Change</th>
          <th>% Change</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            <td>{row.name || "-"}</td>
            <td>{row.latest_price.value != null ? Number(row.latest_price.value).toLocaleString() : "-"}</td>
            <td className={row.latest_price.change > 0 ? "text-success" : "text-danger"}>
              {row.latest_price.change != null ? (row.latest_price.change > 0 ? "+" : "") + row.latest_price.change : "-"}
            </td>
            <td className={row.latest_price.percent > 0 ? "text-success" : "text-danger"}>
              {row.latest_price.percent != null ? (row.latest_price.percent > 0 ? "+" : "") + row.latest_price.percent + "%" : "-"}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  return (
    <div className="shadow-sm p-3 mb-4 bg-white rounded">
      <h6 className="fw-bold">Indian Indices</h6>
      {loading ? <Spinner animation="border" variant="primary" /> : renderTable(indianIndices)}

      <h6 className="fw-bold mt-4">Global Indices</h6>
      {loading ? <Spinner animation="border" variant="primary" /> : renderTable(globalIndices)}
    </div>
  );
};

export default IndicesOverview;
