import React from "react";

export default function ContentUpload() {
  return (
    <div className="space-y-4">

      <input
        type="text"
        placeholder="Title"
        className="w-full px-3 py-2 bg-[#262b46] rounded-md text-white"
      />

      <input
        type="text"
        placeholder="Description"
        className="w-full px-3 py-2 bg-[#262b46] rounded-md text-white"
      />

      <input
        type="file"
        className="w-full text-sm text-gray-300"
      />

      <button className="w-full py-2 bg-[#f5c658] hover:bg-[#ffc93c] text-[#0f1537] font-semibold rounded-md">
        Upload
      </button>

    </div>
  );
}