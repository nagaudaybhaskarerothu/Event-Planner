import React from "react";

export default function AddEvent({ events, setEvents }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const form = {
      id: Date.now(),
      title: formData.get("title"),
      date: formData.get("date"),
      time: formData.get("time"),
      location: formData.get("location"),
    };

    setEvents([...events, form]);

    e.target.reset();
  };

  return (
    <div className="add-event-container">

      <h2>Add New Event</h2>

      <form onSubmit={handleSubmit} className="event-form">

        <input
          type="text"
          name="title"
          placeholder="Enter title"
          onChange={(e) => e.target.value}
          required
        />

        <input
          type="date"
          name="date"
          onChange={(e) => e.target.value}
          required
        />

        <input
          type="time"
          name="time"
          onChange={(e) => e.target.value}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Enter location"
          onChange={(e) => e.target.value}
          required
        />

        <button type="submit" className="add-button">
          ➕ Add Event
        </button>

      </form>

    </div>
  );
}