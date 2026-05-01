import React from "react";
import Sidebar from "../components/Sidebar";
import StudentList from "../Components/StudentList";

export default function TeacherPanel() {
  const students = [
    { name: "Rahul", course: "React", attendance: "85%", marks: 78 },
    { name: "Priya", course: "JS", attendance: "90%", marks: 88 }
  ];

  return (
    <div className="flex bg-[#0f1537] min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="ml-64 w-full flex justify-center px-6 py-10">

        <div className="w-full max-w-6xl space-y-10">

          {/* DASHBOARD TITLE */}
          <h1 className="text-2xl font-bold text-white">
            Teacher Dashboard
          </h1>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-[#1f2a44] p-6 rounded-xl text-white shadow-lg">
              <p className="text-sm text-gray-400">Total Students</p>
              <h2 className="text-3xl font-bold mt-2">
                {students.length}
              </h2>
            </div>

            <div className="bg-[#1f2a44] p-6 rounded-xl text-white shadow-lg">
              <p className="text-sm text-gray-400">Assignments</p>
              <h2 className="text-3xl font-bold mt-2">5</h2>
            </div>

            <div className="bg-[#1f2a44] p-6 rounded-xl text-white shadow-lg">
              <p className="text-sm text-gray-400">Avg Marks</p>
              <h2 className="text-3xl font-bold mt-2">83%</h2>
            </div>

          </div>

          {/* UPLOAD SECTION */}
          <div className="bg-[#1f2a44] p-6 rounded-xl shadow-lg text-white">

            <h2 className="text-lg font-semibold mb-6">
              Upload Assignment
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="Title"
                className="px-4 py-3 rounded-lg bg-[#262b46] text-white focus:outline-none"
              />

              <input
                type="text"
                placeholder="Description"
                className="px-4 py-3 rounded-lg bg-[#262b46] text-white focus:outline-none"
              />

              <input
                type="file"
                className="text-sm"
              />

              <button className="bg-[#f5c658] text-black py-3 rounded-lg hover:bg-[#ffc93c] transition">
                Upload
              </button>

            </div>

          </div>

          {/* STUDENT TABLE */}
          <div className="bg-[#1f2a44] p-6 rounded-xl shadow-lg text-white">

            <h2 className="text-lg font-semibold mb-6">
              Students Progress
            </h2>

            <div className="overflow-x-auto">
              <StudentList students={students} />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}