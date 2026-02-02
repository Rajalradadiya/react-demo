import DashboardSide from './DashboardSide';
import StatsSection from './StatsSection';
import Dashboard from './Dashboardchart';
import "./Dashboardpage.css";


export default function Dashboardpage() {
  return (
    <div  className="hero-section" >
      <div className="left-main">
        <StatsSection/>
        <Dashboard/>
      </div>
      <div className="right-main">
        <DashboardSide />
      </div>
    </div>
  );
}