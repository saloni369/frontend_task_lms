import React, { useState } from "react";
import AssignmentForm from "../Components/AssignmentForm";
import AssignmentList from "../Components/AssignmentList";
import "./TeacherPanel.css";

export default function TeacherPanel() {
  const [assignments, setAssignments] = useState([]);

  const addAssignment = (assignment) => {
    setAssignments([...assignments, assignment]);
  };

  return (
    <div className="teacher-layout">

      {/* LEFT: BIG FORM */}
      <div className="form-section">
        <AssignmentForm addAssignment={addAssignment} />
      </div>

      {/* RIGHT: LIST */}
      <div className="list-section">
        <AssignmentList assignments={assignments} />
      </div>

    </div>
  );
}