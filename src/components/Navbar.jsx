import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { GraduationScrollIcon } from "@hugeicons/core-free-icons";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <HugeiconsIcon icon={GraduationScrollIcon} size={28} />
          CampusEvent
        </Link>
        <div className="navbar-links">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/events" className="navbar-link">Events</Link>
          <Link to="/dashboard" className="navbar-link">Dashboard</Link>
          <Link to="/login" className="navbar-link navbar-login">Login</Link>
        </div>
      </div>
    </nav>
  );
}