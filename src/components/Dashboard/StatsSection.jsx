import "./StatsSection.css";

const StatCard = ({ title, value, delta, deltaType, bgClass, suffix }) => {
  return (
    <div className={`stat-card ${bgClass}`}>
      <div className="stat-content">
        <p className="stat-title">{title}</p>
        <h2 className="stat-value">
          {value}
          {suffix && <span className="suffix">{suffix}</span>}
        </h2>

        {delta && (
          <div className={`stat-delta ${deltaType}`}>
            {deltaType === "up" ? "▲" : "▼"} {delta}
          </div>
        )}
      </div>

      <div className="arrow-btn">›</div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <div className="stats-wrapper">
      <div className="stats-row">
        <StatCard
          title="PERFORMANCE RANK"
          value="23"
          delta="+3"
          deltaType="up"
          bgClass="bg-purple"
        />

        <StatCard
          title="AVERAGE SCORE"
          value="86"
          suffix="%"
          delta="+2.1%"
          deltaType="up"
          bgClass="bg-green"
        />

        <StatCard
          title="AVERAGE TIME TAKEN"
          value="59"
          suffix="mins"
          delta="+1min"
          deltaType="down"
          bgClass="bg-blue"
        />
      </div>

      <div className="approved-card">
        <span className="approved-icon"></span>
        <span className="approved-text">
          <img src="explore.svg" alt="explore" />APPROVED EXCURSION - GLENMARK PVT. LTD.
        </span>
        <span className="arrow-btn small"><img src="chevron-right.svg" alt="chevron-right" /></span>
      </div>
    </div>
  );
};

export default StatsSection;
