import { Outlet } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { HeartAddIcon } from "@hugeicons/core-free-icons";
import Navbar from "./Navbar";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          DIXIE GAMPIC | JAKE ASHLEY BALLENAS
        </p>
      </footer>
    </div>
  );
}