import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js";
import useChartFilters from "./FiltersBar";
import "./PerformanceRank.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

/* ---- CUSTOM PLUGIN (ONLY FOR THIS CHART) ---- */
const rankMarkerPlugin = {
  id: "rankMarkers",
  afterDraw(chart) {
    const { ctx, scales } = chart;
    const y86 = scales.y.getPixelForValue(86);
    const y98 = scales.y.getPixelForValue(98);
    const xEnd = scales.x.right;

    ctx.save();
    ctx.lineWidth = 2;

    ctx.strokeStyle = "#3b82f6";
    ctx.beginPath();
    ctx.moveTo(scales.x.left, y86);
    ctx.lineTo(xEnd - 10, y86);
    ctx.stroke();

    ctx.strokeStyle = "#14b8a6";
    ctx.beginPath();
    ctx.moveTo(scales.x.left, y98);
    ctx.lineTo(xEnd - 10, y98);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(xEnd - 20, scales.y.bottom);
    ctx.lineTo(xEnd - 20, y98);
    ctx.stroke();

    ctx.font = "600 12px Inter";
    ctx.fillStyle = "#3b82f6";
    ctx.fillText("Rank 23 - 86%", xEnd - 120, y86 - 6);

    ctx.fillStyle = "#14b8a6";
    ctx.fillText("Rank 1 - 98%", xEnd - 110, y98 - 6);

    ctx.restore();
  },
};

export default function PerformanceRank() {
  const filters = useChartFilters(() => {});

  const data = {
    labels: ["", "", "", "", "", "", ""],
    datasets: [
      {
        data: [5, 9, 15, 28, 45, 70, 98],
        tension: 0.45,
        borderColor: "#22c55e",
        backgroundColor: (ctx) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
          g.addColorStop(0, "rgba(34,197,94,.25)");
          g.addColorStop(0.5, "rgba(250,204,21,.25)");
          g.addColorStop(1, "rgba(249,115,22,.25)");
          return g;
        },
        fill: true,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: { display: false },
      y: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 10,
          callback: (v) => `${v}%`,
        },
        grid: {
          borderDash: [4, 4],
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div className="pr-card">
      <h3>Performance Rank Among Peers</h3>

      <div className="pbs-filters">
        <input
          type="date"
          value={filters.fromDate}
          onChange={(e) => filters.setFromDate(e.target.value)}
        />
        <input
          type="date"
          value={filters.toDate}
          onChange={(e) => filters.setToDate(e.target.value)}
        />
      </div>

      <div className="pbs-range">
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


      {/* ✅ plugin ONLY here */}
      <Line data={data} options={options} plugins={[rankMarkerPlugin]} />
    </div>
  );
}
