import React from "react";
import Navbar from "../components/Common/Navbar";
import ContentUpload from "./ContentUpload";
import StudentList from "./StudentList";

const Dashboard = () => {
  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <ContentUpload />
        <StudentList />
      </div>
    </>
  );
};

export default Dashboard;