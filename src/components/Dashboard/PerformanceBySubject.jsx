import { useState } from "react";
import useChartFilters from "./FiltersBar";
import "./PerformanceBySubject.css";

export default function PerformanceBySubject() {
  const [value, setValue] = useState(58); // percentage
  const filters = useChartFilters(() => {});

  return (
    <div className="pbs-card">
      <div className="pbs-header">
        <h3>Performance by Subject</h3>
        <span className="pbs-subject">Social Science ▾</span>
      </div>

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

      <div
        className="donut"
        style={{
          background: `conic-gradient(
            #f9ef87 0deg ${value * 3.6}deg,
            #e5e5e5 ${value * 3.6}deg 360deg
          )`,
        }}
      >
        <span>{value}%</span>
      </div>
    </div>
  );
}
