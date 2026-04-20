import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  Calendar01Icon, 
  Clock01Icon, 
  Location01Icon, 
  UserMultiple02Icon,
  UserIcon,
  ArrowLeft01Icon 
} from "@hugeicons/core-free-icons";
import "./EventDetails.css";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    try {
      // First, try to find the event in localStorage
      const storedEvents = localStorage.getItem("campusEvents");
      const events = storedEvents ? JSON.parse(storedEvents) : [];
      const localEvent = events.find((e) => e.id === parseInt(id) || e.id === id);
      
      if (localEvent) {
        // Event found in localStorage
        const detailedEvent = {
          ...localEvent,
          time: localEvent.time || "2:00 PM - 5:00 PM",
          location: localEvent.location || "Main Campus Hall",
          organizer: "Student Council",
          attendees: Math.floor(Math.random() * 100) + 20,
        };
        setEvent(detailedEvent);
        setLoading(false);
      } else {
        // Event not in localStorage, fetch from API
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
          .then((res) => res.json())
          .then((data) => {
            // Add extra event details
            const categories = ["academic", "social", "sports", "cultural", "tech"];
            const detailedEvent = {
              ...data,
              category: categories[Math.floor(Math.random() * categories.length)],
              date: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
              time: "2:00 PM - 5:00 PM",
              location: "Main Campus Hall",
              organizer: "Student Council",
              attendees: Math.floor(Math.random() * 100) + 20,
            };
            setEvent(detailedEvent);
            setLoading(false);
          })
          .catch((err) => {
            console.error("Error fetching event:", err);
            setLoading(false);
          });
      }
    } catch (error) {
      console.error("Error loading event:", error);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="event-details-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="event-details-container">
      <Link to="/events" className="back-link">
        <HugeiconsIcon icon={ArrowLeft01Icon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
        Back to Events
      </Link>

      <div className="event-details-card">
        <div className="event-details-header">
          <div className="header-top">
            <span className={`event-badge ${event.category}`}>
              {event.category}
            </span>
            <button className="register-btn">Register Now</button>
          </div>
          
          <div className="event-id-badge">
            Event ID: {event.id}
          </div>
          <h1 className="event-details-title">{event.title}</h1>
        </div>

        <div className="event-details-info">
          <div className="info-item">
            <span className="info-icon">
              <HugeiconsIcon icon={Calendar01Icon} size={28} color="var(--accent)" />
            </span>
            <div>
              <h4>Date</h4>
              <p>{event.date}</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">
              <HugeiconsIcon icon={Clock01Icon} size={28} color="var(--accent)" />
            </span>
            <div>
              <h4>Time</h4>
              <p>{event.time}</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">
              <HugeiconsIcon icon={Location01Icon} size={28} color="var(--accent)" />
            </span>
            <div>
              <h4>Location</h4>
              <p>{event.location}</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">
              <HugeiconsIcon icon={UserMultiple02Icon} size={28} color="var(--accent)" />
            </span>
            <div>
              <h4>Attendees</h4>
              <p>{event.attendees} registered</p>
            </div>
          </div>
        </div>

        <div className="event-details-content">
          <h3>About This Event</h3>
          <p className="event-description-full">{event.body}</p>
          <p className="event-description-full">
            Join us for an incredible experience that you won't want to miss! 
            This event brings together students, faculty, and special guests for 
            an engaging and memorable occasion. Whether you're looking to learn 
            something new, network with peers, or simply have fun, this event has 
            something for everyone.
          </p>
        </div>

        <div className="event-details-organizer">
          <h3>Organized By</h3>
          <div className="organizer-card">
            <div className="organizer-avatar">
              <HugeiconsIcon icon={UserIcon} size={32} color="var(--accent)" />
            </div>
            <div>
              <h4>{event.organizer}</h4>
              <p>Official Campus Organization</p>
            </div>
          </div>
        </div>

        <div className="event-details-actions">
          <button className="action-btn primary">Register for Event</button>
          <button className="action-btn secondary">Share Event</button>
          <button className="action-btn secondary">Add to Calendar</button>
        </div>
      </div>
    </div>
  );
}