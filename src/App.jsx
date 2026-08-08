import React, { useState } from "react";
import initialEvents from "./data/Events";
import Home from "./components/Home";
import AddEvent from "./components/AddEvent";
import "./App.css";

export default function App() {
  const [events, setEvents] = useState(initialEvents);

  return (
    <div className="app">

      <h1 className="main-title">📅 Event Planner</h1>

      <AddEvent
        events={events}
        setEvents={setEvents}
      />

      <Home
        events={events}
        setEvents={setEvents}
      />

    </div>
  );
}