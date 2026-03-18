import React from "react";
import Navbar from "../components/Navbar";
import AuthTabs from "../components/AuthTabs";

export default function AuthPage() {
  return (
    <div className="container-fluid vh-100 d-flex flex-column">
      {/* <Navbar /> */}
      <div className="flex-grow-1 d-flex justify-content-center align-items-center">
        <AuthTabs />
      </div>
    </div>
  );
}
