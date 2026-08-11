import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f4f8ff 0%, #eef7f7 100%)",
    padding: "32px"
  },
  container: {
    maxWidth: "1400px",
    margin: "0 auto"
  },
  headerCard: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "24px 28px",
    boxShadow: "0 10px 30px rgba(31, 71, 136, 0.08)",
    border: "1px solid #e6eef8",
    marginBottom: "24px"
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700,
    color: "#16324f"
  },
  subtitle: {
    marginTop: "8px",
    color: "#5f7490",
    fontSize: "15px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "18px"
  },
  card: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "20px",
    border: "1px solid #e4edf8",
    boxShadow: "0 10px 26px rgba(22, 50, 79, 0.08)"
  },
  algo: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#5d7695",
    textTransform: "uppercase",
    marginBottom: "10px"
  },
  big: {
    fontSize: "28px",
    fontWeight: 700,
    color: "#16324f",
    marginBottom: "12px"
  },
  line: {
    fontSize: "14px",
    color: "#496581",
    marginBottom: "8px"
  }
};

export default function PerformancePage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}/performance/`)
      .then((res) => {
        setData(res.data || []);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerCard}>
          <h1 style={styles.title}>Model Performance Overview</h1>
          <div style={styles.subtitle}>
            Ringkasan performa penggunaan model berdasarkan histori prediksi yang tersimpan.
          </div>
        </div>

        <div style={styles.grid}>
          {data.map((item) => (
            <div key={item.algorithm} style={styles.card}>
              <div style={styles.algo}>
                {item.algorithm.replaceAll("_", " ")}
              </div>
              <div style={styles.big}>{item.total_predictions}</div>
              <div style={styles.line}>Total Predictions: {item.total_predictions}</div>
              <div style={styles.line}>Total Yes: {item.total_yes}</div>
              <div style={styles.line}>Total No: {item.total_no}</div>
              <div style={styles.line}>
                Average Probability: {item.average_probability.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}