// AssignmentList.jsx
import React from "react";
import "./AssignmentList.css";

export default function AssignmentList({ assignments }) {
  if (assignments.length === 0) {
    return (
      <div className="empty-state">
        <p>No assignments uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="assignment-grid">
      {assignments.map((a, index) => (
        <div key={index} className="assignment-card">

          <h3>{a.title}</h3>
          <p>{a.desc}</p>
          <p><strong>Due:</strong> {a.date}</p>
          <p><strong>File:</strong> {a.fileName}</p>

        </div>
      ))}
    </div>
  );
}