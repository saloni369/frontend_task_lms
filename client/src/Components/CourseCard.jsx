// CourseCard.jsx
import React from "react";

export default function CourseCard({ course }) {
  return (
    <div className="card">

      {/* Course Title */}
      <h3>{course.title}</h3>
      
      <p>{course.description}</p>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: course.progress + "%" }}
        ></div>
      </div>

      {/* Progress Text */}
      <p>{course.progress}% completed</p>

      {/* CTA Button */}
      <button className="btn btn-primary">
        Continue Learning
      </button>

    </div>
  );
}