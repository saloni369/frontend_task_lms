// // App.jsx
// import React from "react";
// import Navbar from "./Components/Navbar";
// import StudentDashboard from "./pages/StudentDashboard";
// import TeacherPanel from "./pages/TeacherPanel";
// import LiveClass from "./Components/LiveClass";

// const user = {
//   name: "Ajay",
//   role: "teacher" // change to "teacher"
// };

// export default function App() {
//   return (
//     <>
//       <Navbar
//         user={user}
//         title={
//           user.role === "student"
//             ? "My Learning Dashboard"
//             : "Assignment Panel"
//         }
//       />

//       {user.role === "student" && (
//         <>
//           <StudentDashboard />
//           <LiveClass />
//         </>
//       )}

//       {user.role === "teacher" && <TeacherPanel />}
//     </>
//   );
// }






import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherPanel from "./pages/TeacherPanel";
import LiveClass from "./Components/LiveClass";

export default function App() {

  // ✅ dynamic role (THIS FIXES YOUR ISSUE)
  const [role, setRole] = useState("teacher");

  const user = {
    name: "Saloni",
    role
  };

  return (
    <>
      <Navbar
        user={user}
        setRole={setRole}   // 👈 pass function
      />

      {role === "student" && (
        <>
          <StudentDashboard />
          <LiveClass />
        </>
      )}

      {role === "teacher" && <TeacherPanel />}
    </>
  );
} 




