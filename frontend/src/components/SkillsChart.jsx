import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import "./SkillsChart.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const SkillsChart = ({ skills = [], score = 0 }) => {
  if (!skills.length) return null;

  const barData = {
    labels: skills.slice(0, 10),
    datasets: [
      {
        label: "Skills Detected",
        data: skills.slice(0, 10).map(() => 1),
        backgroundColor: "#e94560",
        borderRadius: 4,
      },
    ],
  };

  const barOptions = {
    indexAxis: "y",
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false, max: 1.5 },
      y: { ticks: { color: "#ccc" } },
    },
  };

  const donutData = {
    labels: ["Score", "Remaining"],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: ["#e94560", "#0f3460"],
        borderWidth: 0,
      },
    ],
  };

  const donutOptions = {
    cutout: "70%",
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  return (
    <div className="charts-row">
      <div className="chart-card">
        <h3>🔍 Detected Skills ({skills.length})</h3>
        <Bar data={barData} options={barOptions} />
        {skills.length > 10 && (
          <p className="more-skills">+{skills.length - 10} more skills detected</p>
        )}
      </div>
      <div className="chart-card donut-card">
        <h3>📊 Resume Score</h3>
        <div className="donut-wrap">
          <Doughnut data={donutData} options={donutOptions} />
          <span className="score-label">{score}/100</span>
        </div>
        <p className={`score-tag ${score >= 70 ? "good" : score >= 40 ? "ok" : "low"}`}>
          {score >= 70 ? "Strong Resume" : score >= 40 ? "Average Resume" : "Needs Improvement"}
        </p>
      </div>
    </div>
  );
};

export default SkillsChart;
