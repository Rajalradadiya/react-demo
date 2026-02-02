import "./Header.css";

export default function Header() {
  return (
    <header className="app-header">
      <div className="search-box">
        <img src="Search.svg" alt="Search" />
        <input
          type="text"
          placeholder="Search Papers, Teachers & Visits"
        />
      </div>

      <div className="header-actions">
        <div className="notification">
          <img src="notification.svg" alt="notification" />
          <span className="dot"></span>
        </div>
        <div className="person-img">
          <img src="prn1.png" alt="" />
        </div>
      </div>
    </header>
  );
}
