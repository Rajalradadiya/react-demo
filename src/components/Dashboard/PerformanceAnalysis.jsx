import { useState } from "react";
import { Bar } from "react-chartjs-2";
import valueOnTopPlugin from "./valueOnTopPlugin";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import useChartFilters from "./FiltersBar";
import "./PerformanceAnalysis.css";

const subjectLeftLabelPlugin = {
  id: "subjectLeftLabel",
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    chart.getDatasetMeta(0).data.forEach((bar, i) => {
      const label = chart.data.labels[i];
      if (!label) return;
      ctx.save();
      ctx.translate(bar.x - bar.width / 2 - 10, bar.y);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#333";
      ctx.font = "500 12px Inter, sans-serif";
      ctx.fillText(label, 0, 0);
      ctx.restore();
    });
  },
};

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  valueOnTopPlugin,
  subjectLeftLabelPlugin
);

export default function PerformanceAnalysis() {
  const labels = [
    "Science","Mathematics","Geography","English",
    "Hindi","Social Science","Information Technology","Economics",
  ];

  const [values, setValues] = useState([81, 32, 50, 90, 73, 86, 68, 71]);

  const reloadData = () =>
    setValues(Array.from({ length: 8 }, () => Math.floor(Math.random() * 100)));

  const filters = useChartFilters(reloadData);

  const getBarColor = (v) =>
    v >= 70 ? "#A8E6A3" : v >= 40 ? "#FFF59D" : "#FF8A8A";

  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: values.map(getBarColor),
      borderRadius: 6,
      barThickness: 50,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => `${c.parsed.y}%` } },
    },
    scales: {
      x: { ticks: { display: false }, grid: { display: false } },
      y: {
        min: 0, max: 100,
        ticks: { stepSize: 10, callback: (v) => `${v}%` },
        grid: { borderDash: [4, 4], drawBorder: false },
      },
    },
  };

  return (
    <div className="pa-card">
      <div className="pa-header">
        <h3>Performance Analysis</h3>

        <div className="filters">
          <div className="range-buttons">
            {["lastMonth", "last3", "last6"].map((r) => (
              <button
                key={r}
                className={filters.activeRange === r ? "active" : ""}
                onClick={() => filters.setActiveRange(r)}
              >
                {r === "lastMonth"
                  ? "Last Month"
                  : r === "last3"
                  ? "Last 3 Months"
                  : "Last 6 Months"}
              </button>
            ))}
          </div>

          <div className="date-inputs">
            <input type="date" value={filters.fromDate}
              onChange={(e) => filters.setFromDate(e.target.value)} />
            <input type="date" value={filters.toDate}
              onChange={(e) => filters.setToDate(e.target.value)} />
          </div>
        </div>
      </div>

      <Bar data={data} options={options} />

      <div className="tests-row">
        {labels.map((_, i) => <span key={i}>12 Tests</span>)}
      </div>
    </div>
  );
}
