import React, { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

export default function AuthTabs() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${isLogin ? "active text-success" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Log In
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${!isLogin ? "active text-success" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </li>
      </ul>

      {/* Conditional Render */}
      {isLogin ? <LoginForm /> : <SignupForm />}
    </div>
  );
}
