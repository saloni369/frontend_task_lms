import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherPanel from "./pages/TeacherPanel";
import LiveClass from "./components/LiveClass";

export default function App() {
  //  Dynamic role state
  const [role, setRole] = useState("Teacher");

  const user = {
    name: "saloni",
    role: role
  };

  return (
    <>
     
      {/* NAVBAR (NOW CONTROLS ROLE) */}
      <Navbar
        user={user}
        setRole={setRole}   // 👈 important
        title={
          role === "student"
            ? "My Learning Dashboard"
            : "Teacher Dashboard"
        }
      />

      {/* STUDENT VIEW */}
      {role === "student" && (
        <>
          <StudentDashboard />
          <LiveClass />
        </>
      )}

      {/* TEACHER VIEW */}
      {role === "teacher" && <TeacherPanel />}
    </>
  );
}