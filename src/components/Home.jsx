import React, { useState } from "react";

export default function Home({ events, setEvents }) {

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");

  const [editEvent, setEditEvent] = useState({
    title: "",
    date: "",
    time: "",
    location: ""
  });

  // Delete Event
  const deleteEvent = (id) => {
    setEvents(
      events.filter((event) => event.id !== id)
    );
  };

  // Start Editing
  const handleEdit = (event) => {
    setEditId(event.id);

    setEditEvent({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location
    });
  };

  // Change Edit Inputs
  const handleChange = (e) => {
    setEditEvent({
      ...editEvent,
      [e.target.name]: e.target.value
    });
  };

  // Save Edited Event
  const handleSave = () => {

    setEvents(
      events.map((event) =>
        event.id === editId
          ? {
              ...event,
              ...editEvent
            }
          : event
      )
    );

    setEditId(null);
  };

  // Search Events
  const filteredEvents = events.filter((event) =>
    event.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="home-container">

      {/* Search */}

      <div className="search-container">

        <input
          type="text"
          placeholder="🔍 Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Events */}

      <div className="events-container">

        {filteredEvents.length === 0 ? (

          <p className="no-events">
            No events found.
          </p>

        ) : (

          filteredEvents.map((event) => (

            <div
              className="event-card"
              key={event.id}
            >

              {editId === event.id ? (

                /* EDIT MODE */

                <div className="edit-container">

                  <h3>✏️ Edit Event</h3>

                  <input
                    type="text"
                    name="title"
                    value={editEvent.title}
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    name="date"
                    value={editEvent.date}
                    onChange={handleChange}
                  />

                  <input
                    type="time"
                    name="time"
                    value={editEvent.time}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="location"
                    value={editEvent.location}
                    onChange={handleChange}
                  />

                  <div className="button-group">

                    <button
                      className="save-button"
                      onClick={handleSave}
                    >
                      💾 Save
                    </button>

                    <button
                      className="cancel-button"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>

                  </div>

                </div>

              ) : (

                /* VIEW MODE */

                <div>

                  <h2>{event.title}</h2>

                  <p>
                    📅 <strong>Date:</strong> {event.date}
                  </p>

                  <p>
                    ⏰ <strong>Time:</strong> {event.time}
                  </p>

                  <p>
                    📍 <strong>Location:</strong> {event.location}
                  </p>

                  <div className="button-group">

                    <button
                      className="edit-button"
                      onClick={() => handleEdit(event)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => deleteEvent(event.id)}
                    >
                      🗑️ Delete
                    </button>

                  </div>

                </div>

              )}

            </div>

          ))

        )}

      </div>

    </div>
  );
}