import React, { useState } from "react";
import "./AssignmentForm.css";

export default function AssignmentForm({ addAssignment }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = () => {
    const newAssignment = {
      title,
      desc,
      date,
      fileName: file?.name
    };

    addAssignment(newAssignment);

    // reset form
    setTitle("");
    setDesc("");
    setDate("");
    setFile(null);
  };

  return (
    <div className="assignment-form">

      <h3>Upload Assignment</h3>

      {/* Title */}
      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Description */}
      <textarea
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      {/* Date */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {/* File Upload */}
      <input
        type="file"
        className="file-input"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {/* Show file name */}
      {file && <p className="file-name">{file.name}</p>}

      {/* Submit */}
      <button className="submit-btn" onClick={handleSubmit}>
        Submit Assignment
      </button>

    </div>
  );
}