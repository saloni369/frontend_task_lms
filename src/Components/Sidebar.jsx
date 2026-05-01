import React from "react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#1a1f3c] text-white min-h-screen p-5">

      <h1 className="text-xl font-bold mb-8">GenAlpha</h1>

      <ul className="space-y-4">
        <li className="hover:text-[#f5c658] cursor-pointer">
          📊 Dashboard
        </li>
        <li className="hover:text-[#f5c658] cursor-pointer">
          👨‍🎓 Students
        </li>
        <li className="hover:text-[#f5c658] cursor-pointer">
          📤 Upload
        </li>
      </ul>

    </div>
  );
}