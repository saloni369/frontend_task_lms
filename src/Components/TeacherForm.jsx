import React from "react";
import ContentUpload from "../Components/ContentUpload";
import StudentList from "../Components/StudentList";

export default function TeacherPanel() {
  return (
    <div className="min-h-screen bg-[#0f1537] p-6">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SIDE */}
        <div className="lg:col-span-1 space-y-6">

          {/* TOTAL STUDENTS */}
          <div className="bg-[#1a1f3c] p-6 rounded-xl shadow-lg text-white">
            <h3 className="text-sm opacity-70">Total Students</h3>
            <p className="text-3xl font-bold mt-2">2</p>
          </div>

          {/* UPLOAD */}
          <div className="bg-[#1a1f3c] p-6 rounded-xl shadow-lg text-white">
            <h2 className="text-lg font-semibold mb-4">
              Upload Content
            </h2>
            <ContentUpload />
          </div>

        </div>

        {/* RIGHT SIDE (TABLE BIG) */}
        <div className="lg:col-span-2 bg-[#1a1f3c] p-6 rounded-xl shadow-lg text-white">

          <h2 className="text-lg font-semibold mb-4">
            Students Progress
          </h2>

          <StudentList />

        </div>

      </div>
    </div>
  );
}