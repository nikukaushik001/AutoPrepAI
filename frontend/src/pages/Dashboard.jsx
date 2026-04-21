import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { getDashboardData } from "../services/api";
import "./Dashboard.css";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getDashboardData();
      setData(res.data);
    } catch {
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return <div className="page dashboard-page loading-msg">Loading dashboard…</div>;
  if (error)   return <div className="page dashboard-page error-msg">⚠ {error} <button onClick={fetchData}>Retry</button></div>;

  const roles = Object.keys(data.roles_attempted);

  const barData = {
    labels: roles,
    datasets: [
      {
        label: "Sessions Attempted",
        data: roles.map((r) => data.roles_attempted[r]),
        backgroundColor: "#e94560",
        borderRadius: 4,
      },
      {
        label: "Avg Score",
        data: roles.map((r) => data.avg_score_by_role[r]),
        backgroundColor: "#2ecc71",
        borderRadius: 4,
      },
    ],
  };

  const barOptions = {
    plugins: { legend: { labels: { color: "#ccc" } } },
    scales: {
      x: { ticks: { color: "#ccc" } },
      y: { ticks: { color: "#ccc" }, beginAtZero: true },
    },
  };

  const history = data.score_history || [];
  const lineData = {
    labels: history.map((_, i) => `#${i + 1}`),
    datasets: [
      {
        label: "Answer Score",
        data: history.map((h) => h.score),
        borderColor: "#e94560",
        backgroundColor: "rgba(233,69,96,0.15)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const lineOptions = {
    plugins: { legend: { labels: { color: "#ccc" } } },
    scales: {
      x: { ticks: { color: "#ccc" } },
      y: { ticks: { color: "#ccc" }, min: 0, max: 100 },
    },
  };

  return (
    <div className="page dashboard-page">
      <h1>📈 Dashboard</h1>

      <div className="stat-cards">
        <div className="stat-card">
          <span className="stat-num">{data.total_sessions}</span>
          <span className="stat-label">Total Sessions</span>
        </div>
        {roles.map((r) => (
          <div className="stat-card" key={r}>
            <span className="stat-num">{data.questions_per_role[r]}</span>
            <span className="stat-label">{r} Questions</span>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="dash-chart-card">
          <h3>Role Activity &amp; Avg Score</h3>
          <Bar data={barData} options={barOptions} />
        </div>
        {history.length > 0 && (
          <div className="dash-chart-card">
            <h3>Score History</h3>
            <Line data={lineData} options={lineOptions} />
          </div>
        )}
      </div>

      {history.length === 0 && (
        <p className="no-data">No interview sessions yet. Go to the Interview page to start!</p>
      )}

      <button className="refresh-btn" onClick={fetchData}>🔄 Refresh</button>
    </div>
  );
};

export default Dashboard;
