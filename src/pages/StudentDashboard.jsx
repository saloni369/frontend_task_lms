import React from "react";
import CourseCard from "../Components/CourseCard";
import LiveClassList from "../Components/LiveClassList";
import "./StudentDashboard.css";

const courses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn fundamentals of React",
    progress: 60
  },
  {
    id: 2,
    title: "JavaScript Advanced",
    description: "Deep dive into JS",
    progress: 40
  }
];

export default function StudentDashboard() {
  return (
    <div className="dashboard-layout">

      {/* LEFT SIDE (MAIN DASHBOARD) */}
      <div className="main-content">
        <h2>My Learning Dashboard</h2>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>

      {/* RIGHT SIDE (LIVE CLASS PANEL) */}
      <div className="live-panel">
        <LiveClassList />
      </div>

    </div>
  );
}