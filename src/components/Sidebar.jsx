import "./sidebar.css";

export default function MainSidebar({ activePage, setActivePage }) {
  return (
    <aside className="mainSidebar">
      <div className="logo">
        <img src="logo.svg" alt="logo" />
      </div>

      <div className="sidebar-menu">
        <div
          className={`icon ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => setActivePage("dashboard")}
        >
          <img src="Dashboard.svg" alt="dashboard" />
        </div>

        <div
          className={`icon ${activePage === "papers" ? "active" : ""}`}
          onClick={() => setActivePage("papers")}
        >
          <img src="assignment.svg" alt="assignment" />
        </div>

        <div
          className={`icon ${activePage === "notes" ? "active" : ""}`}
          onClick={() => setActivePage("notes")}
        >
          <img src="note_stack.svg" alt="note_stack" />
        </div>

        <div
          className={`icon ${activePage === "magic" ? "active" : ""}`}
          onClick={() => setActivePage("magic")}
        >
          <img src="wand_stars.svg" alt="wand_stars" />
        </div>

        <div
          className={`icon ${activePage === "explore" ? "active" : ""}`}
          onClick={() => setActivePage("explore")}
        >
          <img src="explore-light.svg" alt="explore-light" />
        </div>
      </div>

      <div className="rocket-launch">
        <img src="rocket_launch.svg" alt="rocket_launch" />
      </div>
    </aside>
  );
}
