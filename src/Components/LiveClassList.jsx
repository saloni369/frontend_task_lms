import React from "react";
import LiveClassCard from "./LiveClassCard";
import "./LiveClassList.css";

export default function LiveClassList() {

  // Dummy data 
  const classes = [
    { type: "upcoming", title: "React Live", time: "2026-04-20T18:00:00" },
    { type: "ongoing", title: "JS Live", time: "2026-04-17T00:00:00" },
    { type: "ended", title: "HTML Session", time: "2026-04-10T18:00:00" }
  ];

  return (
    <div className="live-container">

      <h3>Live Classes</h3>

      {classes.map((cls, index) => (
        <LiveClassCard key={index} data={cls} />
      ))}

    </div>
  );
}