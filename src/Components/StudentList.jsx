import React from "react";

export default function StudentList({ students }) {
  return (
    <table className="w-full text-left">

      <thead>
        <tr className="bg-[#262b46] text-gray-300">
          <th className="p-3">Name</th>
          <th className="p-3">Course</th>
          <th className="p-3">Attendance</th>
          <th className="p-3">Marks</th>
        </tr>
      </thead>

      <tbody>
        {students.map((s, i) => (
          <tr
            key={i}
            className="border-b border-gray-700 hover:bg-[#262b46]"
          >
            <td className="p-3">{s.name}</td>
            <td className="p-3">{s.course}</td>
            <td className="p-3">{s.attendance}</td>
            <td className="p-3 font-semibold">{s.marks}</td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}