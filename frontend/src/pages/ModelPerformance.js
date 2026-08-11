import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

export default function ModelPerformance() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/performance/`)
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: "1100px", margin: "auto" }}>
      <h2>Model Performance</h2>

      <table border="1" cellPadding="8" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Algorithm</th>
            <th>Total Predictions</th>
            <th>Total Yes</th>
            <th>Total No</th>
            <th>Average Probability (%)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.algorithm.replaceAll("_", " ").toUpperCase()}</td>
              <td>{row.total_predictions}</td>
              <td>{row.total_yes}</td>
              <td>{row.total_no}</td>
              <td>{row.average_probability.toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}