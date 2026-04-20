import { HugeiconsIcon } from "@hugeicons/react";
import { useNavigate } from "react-router-dom";
import { 
  Calendar01Icon, 
  CheckmarkCircle02Icon, 
  Target01Icon, 
  StarIcon,
  Book02Icon,
  GiftIcon,
  FootballIcon,
  PlusSignIcon,
  Search01Icon,
  Analytics01Icon,
  Settings02Icon
} from "@hugeicons/core-free-icons";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleCreateEvent = () => {
    navigate("/create-event");
  };

  const handleBrowseEvents = () => {
    navigate("/events");
  };

  const handleViewAnalytics = () => {
    // Navigate to analytics page (you can create this page later)
    alert("Analytics feature - Coming soon!");
  };

  const handleSettings = () => {
    // Navigate to settings page (you can create this page later)
    alert("Settings feature - Coming soon!");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <p>Manage your events and stay organized</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <HugeiconsIcon icon={Calendar01Icon} size={48} color="var(--accent)" />
          </div>
          <div className="stat-content">
            <h3>12</h3>
            <p>Upcoming Events</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={48} color="var(--accent)" />
          </div>
          <div className="stat-content">
            <h3>8</h3>
            <p>Registered Events</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <HugeiconsIcon icon={Target01Icon} size={48} color="var(--accent)" />
          </div>
          <div className="stat-content">
            <h3>5</h3>
            <p>Events Attended</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <HugeiconsIcon icon={StarIcon} size={48} color="var(--accent)" />
          </div>
          <div className="stat-content">
            <h3>95%</h3>
            <p>Attendance Rate</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Your Upcoming Events</h2>
          <div className="event-list">
            <div className="event-item">
              <div className="event-item-icon">
                <HugeiconsIcon icon={Book02Icon} size={32} color="var(--accent)" />
              </div>
              <div className="event-item-content">
                <h4>Academic Workshop</h4>
                <p>Tomorrow at 2:00 PM</p>
              </div>
              <span className="event-item-badge academic">Academic</span>
            </div>
            <div className="event-item">
              <div className="event-item-icon">
                <HugeiconsIcon icon={GiftIcon} size={32} color="var(--accent)" />
              </div>
              <div className="event-item-content">
                <h4>Campus Social Night</h4>
                <p>Friday at 7:00 PM</p>
              </div>
              <span className="event-item-badge social">Social</span>
            </div>
            <div className="event-item">
              <div className="event-item-icon">
                <HugeiconsIcon icon={FootballIcon} size={32} color="var(--accent)" />
              </div>
              <div className="event-item-content">
                <h4>Sports Tournament</h4>
                <p>Next Monday at 3:00 PM</p>
              </div>
              <span className="event-item-badge sports">Sports</span>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <button className="action-card" onClick={handleCreateEvent}>
              <span className="action-icon">
                <HugeiconsIcon icon={PlusSignIcon} size={32} color="var(--accent)" />
              </span>
              <span>Create Event</span>
            </button>
            <button className="action-card" onClick={handleBrowseEvents}>
              <span className="action-icon">
                <HugeiconsIcon icon={Search01Icon} size={32} color="var(--accent)" />
              </span>
              <span>Browse Events</span>
            </button>
            <button className="action-card" onClick={handleViewAnalytics}>
              <span className="action-icon">
                <HugeiconsIcon icon={Analytics01Icon} size={32} color="var(--accent)" />
              </span>
              <span>View Analytics</span>
            </button>
            <button className="action-card" onClick={handleSettings}>
              <span className="action-icon">
                <HugeiconsIcon icon={Settings02Icon} size={32} color="var(--accent)" />
              </span>
              <span>Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}