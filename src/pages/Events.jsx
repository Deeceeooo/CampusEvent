import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Calendar01Icon, AlertCircleIcon, Delete02Icon } from "@hugeicons/core-free-icons";
import "./Events.css";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "academic", "social", "sports", "cultural", "tech"];

  const loadEventsFromStorage = () => {
    try {
      const storedEvents = localStorage.getItem("campusEvents");
      return storedEvents ? JSON.parse(storedEvents) : [];
    } catch (error) {
      console.error("Error loading events from localStorage:", error);
      return [];
    }
  };

  const saveEventsToStorage = (eventsData) => {
    try {
      localStorage.setItem("campusEvents", JSON.stringify(eventsData));
    } catch (error) {
      console.error("Error saving events to localStorage:", error);
    }
  };

  const fetchEvents = () => {
    setLoading(true);
    
    // First, check if we have events in localStorage
    const storedEvents = loadEventsFromStorage();
    
    if (storedEvents.length > 0) {
      // Use stored events
      setEvents(storedEvents);
      setFilteredEvents(storedEvents);
      setLastUpdated(new Date());
      setLoading(false);
    } else {
      // Fetch from API only if no stored events
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch");
          return res.json();
        })
        .then((data) => {
          // Add random categories to events for filtering demo
          const eventsWithCategories = data.slice(0, 12).map((event) => ({
            ...event,
            category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
            date: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          }));
          setEvents(eventsWithCategories);
          setFilteredEvents(eventsWithCategories);
          saveEventsToStorage(eventsWithCategories);
          setLastUpdated(new Date());
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Delete event handler
  const handleDeleteEvent = (eventId) => {
    const updatedEvents = events.filter((event) => event.id !== eventId);
    setEvents(updatedEvents);
    saveEventsToStorage(updatedEvents);
    setFilteredEvents(updatedEvents.filter((event) => {
      const matchesSearch = !searchQuery || 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.body.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }));
  };

  // Filter events based on search and category
  useEffect(() => {
    let filtered = events;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.body.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((event) => event.category === selectedCategory);
    }

    setFilteredEvents(filtered);
  }, [searchQuery, selectedCategory, events]);

  if (loading) {
    return (
      <div className="events-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading amazing events...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="events-container">
        <div className="error">
          <span className="error-icon">
            <HugeiconsIcon icon={AlertCircleIcon} size={64} color="var(--accent)" />
          </span>
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button onClick={fetchEvents}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="events-container">
      <div className="events-header">
        <h1>Campus Events</h1>
        <p className="last-updated">
          <HugeiconsIcon icon={Calendar01Icon} size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
          Last Updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </div>

      <div className="events-controls">
        <div className="search-box">
          <span className="search-icon">
            <HugeiconsIcon icon={Search01Icon} size={20} color="var(--text-light)" />
          </span>
          <input
            type="search"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="no-results">
          <span className="no-results-icon">
            <HugeiconsIcon icon={Search01Icon} size={64} color="var(--text-light)" style={{ opacity: 0.5 }} />
          </span>
          <h3>No events found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-card-header">
                <span className={`event-category ${event.category}`}>
                  {event.category}
                </span>
                <span className="event-date">
                  <HugeiconsIcon icon={Calendar01Icon} size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
                  {event.date}
                </span>
              </div>
              <h3 className="event-title">{event.title}</h3>
              <p className="event-description">
                {event.body.substring(0, 100)}...
              </p>
              <div className="event-card-actions">
                <Link to={`/events/${event.id}`} className="event-link">
                  View Details →
                </Link>
                <button 
                  className="delete-event-btn" 
                  onClick={() => handleDeleteEvent(event.id)}
                  aria-label="Delete event"
                  title="Delete event"
                >
                  <HugeiconsIcon icon={Delete02Icon} size={18} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}