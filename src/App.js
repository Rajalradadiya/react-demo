import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboardpage from "./components/Dashboard/Dashboardpage";
import PublicPapersPage from "./components/publicpapers/PublicPapersPage";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="content-wrapper">
        <div className="header-wrapper">
          <Header />
        </div>
        <div className="page-body">
          {activePage === "dashboard" && <Dashboardpage />}
          {activePage === "papers" && <PublicPapersPage />}
        </div>
      </div>
    </div>
  );
}
