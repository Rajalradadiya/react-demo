import "./DashboardSide.css";

const QuickCard = ({ title, value, badge, borderClass }) => (
  <div className={`quick-card ${borderClass}`}>
    <div>
      <p className="quick-title">{title}</p>
      {value && (
        <h2 className="quick-value">
          {value}
          {badge && <span className="badge">{badge}</span>}
        </h2>
      )}
    </div>
    <span className="arrow-btn small"><img src="chevron-right.svg" alt="chevron-right" /></span>
  </div>
);

const NotificationItem = ({ name, text, img }) => (
  <div className="notification-item">
    <img src={img} alt={name} />
    <p>
      <strong>{name}</strong> {text}
    </p>
  </div>
);

const FocusItem = ({ subject, topic, score }) => (
  <div className="focus-item">
    <p className="subject">{subject}</p>
    <p className="topic">
      {topic} – Last Score <span>{score}%</span>
    </p>
  </div>
);

const DashboardSide = () => {
  return (
    <div className="dashboard-side">

      <div className="card-wrapper">
        <QuickCard
          title="PRACTICE PAPERS"
          value="96"
          badge="3"
          borderClass="orange"
        />

        <QuickCard
          title="PUBLIC PAPERS"
          value="23"
          badge="2"
          borderClass="green"
        />

        <QuickCard
          title="AI SMART"
          // value="ASSESSMENT"
          borderClass="purple"
        />
      </div>
      <div className="card-section">
        <h4>Notifications from Teachers</h4>
        <div className="notification-wrapper">
          <NotificationItem
            name="Bhagabati Das"
            text="assigned you physics paper."
          />
          <NotificationItem
            name="Kiran Kumari"
            text="assigned mathematics lesson."
          />
          <NotificationItem
            name="Bhagabati Das"
            text="replied to your physics paper feedback."
          />
        </div>
        <button className="view-btn">View All</button>
      </div>

      <div className="card-section">
        <h4>AI Recommended Focus Area</h4>
        <div className="focusitem-wrapper">
          <FocusItem
            subject="Mathematics"
            topic="Complex Numbers"
            score={43}
          />
          <FocusItem
            subject="Physics"
            topic="Thermodynamics"
            score={37}
          />
          <FocusItem
            subject="Social Science"
            topic="India and the Contemporary World – I"
            score={33}
          />
        </div>
        <button className="view-btn">View All</button>
      </div>
    </div>
  );
};

export default DashboardSide;
