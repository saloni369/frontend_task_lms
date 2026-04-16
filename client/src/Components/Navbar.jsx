import React from "react";


export default function Navbar({ user, setRole }) {
  return (
    <div className="navbar">

      {/* LEFT */}
      <div>GenAlpha</div>

      {/* CENTER */}
      <div className="nav-title">
        {user.role === "student"
          ? "My Learning Dashboard"
          : "Assignment Panel"}
      </div>

      {/* RIGHT */}
      <div className="nav-right">

        {/* ✅ ROLE SWITCH DROPDOWN */}
        <select
          value={user.role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <span>{user.name}</span>
      </div>

    </div>
  );
}
 