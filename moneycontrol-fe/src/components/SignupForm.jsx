import React from "react";

export default function SignupForm() {
  return (
    <form>
      <div className="mb-3">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter your full name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          placeholder="Enter your email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Create a password"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Confirm Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Re-enter your password"
        />
      </div>

      <button type="submit" className="btn btn-success w-100 mb-3">
        Sign Up
      </button>

      <p className="text-center text-muted small">
        By signing up, you agree to our{" "}
        <a href="#" className="text-decoration-underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-decoration-underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
