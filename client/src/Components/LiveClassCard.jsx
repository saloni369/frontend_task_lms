import React, { useEffect, useState } from "react";
import "./LiveClassCard.css";

export default function LiveClassCard({ data }) {

  const [timeLeft, setTimeLeft] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {

      const now = new Date();
      const start = new Date(data.time);
      const diff = start - now;

      if (diff > 0) {
        // BEFORE
        setStatus("Upcoming");

        const hrs = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        setTimeLeft(`${hrs}:${mins}:${secs}`);
      } 
      else if (diff > -3600000) {
        // DURING
        setStatus("Join Now");
        setTimeLeft("Live Now");
      } 
      else {
        // AFTER
        setStatus("Class Ended");
        setTimeLeft("Ended");
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [data.time]);

  return (
    <div className="live-card">

      <h4>{data.title}</h4>
      <p>{timeLeft}</p>

      <button
        className={`live-btn ${status !== "Join Now" ? "disabled" : ""}`}
        disabled={status !== "Join Now"}
      >
        {status}
      </button>

    </div>
  );
}