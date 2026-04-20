import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar01Icon, LocationIcon, ClockIcon, AlignLeftIcon, TagIcon } from "@hugeicons/core-free-icons";
import "./CreateEvent.css";

export default function CreateEvent() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "academic",
    date: "",
    time: "",
    location: "",
  });

  const categories = ["academic", "social", "sports", "cultural", "tech"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.title || !formData.description || !formData.date || !formData.time || !formData.location) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      // Load existing events from localStorage
      const existingEvents = localStorage.getItem("campusEvents");
      const events = existingEvents ? JSON.parse(existingEvents) : [];
      
      // Create new event object
      const newEvent = {
        id: Date.now(), // Use timestamp as unique ID
        title: formData.title,
        body: formData.description,
        category: formData.category,
        date: new Date(formData.date).toLocaleDateString(),
        time: formData.time,
        location: formData.location,
        createdAt: new Date().toISOString(),
      };
      
      // Add new event to the beginning of the array
      const updatedEvents = [newEvent, ...events];
      
      // Save to localStorage
      localStorage.setItem("campusEvents", JSON.stringify(updatedEvents));
      
      console.log("Event created:", newEvent);
      
      // Show success message and redirect
      alert(`Event "${formData.title}" created successfully!`);
      navigate("/events");
    } catch (error) {
      console.error("Error saving event:", error);
      alert("Failed to create event. Please try again.");
    }
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  return (
    <div className="create-event-container">
      <div className="create-event-header">
        <h1>Create New Event</h1>
        <p>Fill in the details to create a campus event</p>
      </div>

      <form onSubmit={handleSubmit} className="create-event-form">
        <div className="form-group">
          <label htmlFor="title">
            <HugeiconsIcon icon={AlignLeftIcon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "8px" }} />
            Event Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter event title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">
            <HugeiconsIcon icon={AlignLeftIcon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "8px" }} />
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description"
            rows="5"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">
              <HugeiconsIcon icon={TagIcon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "8px" }} />
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">
              <HugeiconsIcon icon={Calendar01Icon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "8px" }} />
              Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">
              <HugeiconsIcon icon={ClockIcon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "8px" }} />
              Time *
            </label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">
            <HugeiconsIcon icon={LocationIcon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "8px" }} />
            Location *
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter event location"
            required
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={handleCancel} className="btn-cancel">
            Cancel
          </button>
          <button type="submit" className="btn-submit">
            Create Event
          </button>
        </div>
      </form>
    </div>
  );
}
