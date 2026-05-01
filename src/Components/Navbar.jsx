import React from "react";

export default function Navbar({ user, title }) {
  return (
    <div className="bg-[#1f2a44] text-white px-6 py-4 flex justify-between items-center shadow-md">

      {/* LEFT */}
      <h1 className="text-lg font-semibold">GenAlpha</h1>

      {/* CENTER */}
      <h2 className="text-xl font-bold">{title}</h2>

      {/* RIGHT */}
      <div className="flex items-center gap-2">

        {/* ROLE */}
        <span className="bg-[#f5c658] text-black px-3 py-1 rounded-md text-sm">
          {user.role}
        </span>

        {/* NAME */}
        <span className="font-medium">{user.name}</span>

      </div>
    </div>
  );
}