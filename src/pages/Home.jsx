import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar01Icon, Notification02Icon, Target01Icon } from "@hugeicons/core-free-icons";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to CampusEvent</h1>
          <p className="hero-subtitle">
            Discover and manage amazing campus events all in one place
          </p>
          <div className="hero-buttons">
            <a href="/events" className="btn btn-primary">Explore Events</a>
            <a href="/dashboard" className="btn btn-secondary">Go to Dashboard</a>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">
            <HugeiconsIcon icon={Calendar01Icon} size={48} color="var(--accent)" />
          </div>
          <h3>Easy Scheduling</h3>
          <p>View and manage all your campus events in one organized calendar</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <HugeiconsIcon icon={Notification02Icon} size={48} color="var(--accent)" />
          </div>
          <h3>Real-time Updates</h3>
          <p>Get instant notifications about event changes and new additions</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <HugeiconsIcon icon={Target01Icon} size={48} color="var(--accent)" />
          </div>
          <h3>Personalized</h3>
          <p>Filter and search events based on your interests and schedule</p>
        </div>
      </section>
    </div>
  );
}