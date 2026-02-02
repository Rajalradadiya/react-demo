import PerformanceAnalysis from "./PerformanceAnalysis";
import PerformanceBySubject from "./PerformanceBySubject";
import PerformanceRank from "./PerformanceRank";
import "./Dashboard-chart.css";

export default function Dashboardchart() {
  return (
    <div className="dashboard">
      <div className="full-width">
        <PerformanceAnalysis />
      </div>

      <div className="bottom-grid">
        <PerformanceBySubject />
        <PerformanceRank />
      </div>
    </div>

  );
}
