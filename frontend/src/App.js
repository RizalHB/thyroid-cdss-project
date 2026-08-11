import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import PredictionPage from "./pages/PredictionPage";
import HistoryPage from "./pages/HistoryPage";
import PerformancePage from "./pages/PerformancePage";

function App() {
  const baseTabStyle = {
    padding: "10px 18px",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "14px",
    color: "#333",
    backgroundColor: "#f1f5f9",
    border: "1px solid #dbeafe",
    transition: "0.2s ease",
  };

  const activeTabStyle = {
    backgroundColor: "#ffffff",
    color: "#111827",
    border: "1px solid #cbd5e1",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  };

  return (
    <BrowserRouter>
      <div
        style={{
          padding: "20px",
          minHeight: "100vh",
          background: "#f8fafc",
        }}
      >
        <nav
          style={{
            marginBottom: "20px",
            display: "flex",
            gap: "10px",
            padding: "10px",
            background: "#e2e8f0",
            borderRadius: "14px",
            width: "fit-content",
          }}
        >
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              ...baseTabStyle,
              ...(isActive ? activeTabStyle : {}),
            })}
          >
            Prediction
          </NavLink>

          <NavLink
            to="/history"
            style={({ isActive }) => ({
              ...baseTabStyle,
              ...(isActive ? activeTabStyle : {}),
            })}
          >
            History
          </NavLink>

          <NavLink
            to="/performance"
            style={({ isActive }) => ({
              ...baseTabStyle,
              ...(isActive ? activeTabStyle : {}),
            })}
          >
            Performance
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<PredictionPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/performance" element={<PerformancePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;