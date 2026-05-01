// LiveClass.jsx
import React, { useEffect, useState } from "react";

export default function LiveClass() {

  // Dummy Data
  const liveClass = {
    title: "React Live Session",
    startTime: "2026-04-20T18:00:00"
  };

  // State for countdown
  const [timeLeft, setTimeLeft] = useState("");
  const [status, setStatus] = useState("Upcoming");

  useEffect(() => {

    // Interval updates every second
    const interval = setInterval(() => {

      const now = new Date();
      const start = new Date(liveClass.startTime);
      const diff = start - now;

      if (diff > 0) {
        // BEFORE CLASS START
        setStatus("Upcoming");

        const hrs = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        setTimeLeft(`${hrs}:${mins}:${secs}`);
      } 
      else if (diff > -3600000) {
        // DURING CLASS (1 hour window)
        setStatus("Join Now");
        setTimeLeft("Live Now");
      } 
      else {
        // AFTER CLASS
        setStatus("Class Ended");
        setTimeLeft("00:00:00");
      }

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="card">

      {/* Class Title */}
      <h3>{liveClass.title}</h3>

      {/* Countdown Timer */}
      <p>{timeLeft}</p>

      {/* Button with dynamic state */}
      <button
        className={`btn ${
          status === "Join Now" ? "btn-primary" : "btn-disabled"
        }`}
        disabled={status !== "Join Now"}
      >
        {status}
      </button>

    </div>
  );
}








