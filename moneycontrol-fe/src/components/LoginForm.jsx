import React, { useEffect, useState } from "react";
import { generateKeyPair } from "../utils/keygen";
import { useNavigate } from "react-router-dom";



export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [publicKey, setPublicKey] = useState("");
  const navigate = useNavigate(); 

  useEffect(() => {
    const pk = generateKeyPair();
    setPublicKey(pk);
    localStorage.setItem("publicKey", pk);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        username,
        password,
        publicKey
      };


      // Send login request
      const response = await fetch("http://127.0.0.1:8000/api/user/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }

      // Save tokens for further signed requests
      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);
      console.log("public Key",localStorage.getItem("publicKey"))
      alert("Login successful!");
      setLoading(false);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="">
      <div className="mb-3 d-flex flex-column align-items-start">
        <label className="form-label">Email / Mobile / User ID</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter your email, mobile or user ID"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="mb-3 d-flex flex-column align-items-start">
        <label className="form-label">Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {error && <p className="text-danger">{error}</p>}

      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="text-muted small">Use OTP instead</span>
        <button type="button" className="btn btn-outline-success btn-sm">
          Send OTP
        </button>
      </div>

      <button
        type="submit"
        className="btn btn-success w-100 mb-3"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Log In"}
      </button>

      <div className="text-center text-muted mb-3">
        <small>Or continue with</small>
      </div>

      <div className="d-flex gap-2 mb-3">
        <button className="btn btn-outline-primary w-50">Facebook</button>
        <button className="btn btn-outline-danger w-50">Google</button>
      </div>

      <p className="text-center text-muted small">
        By continuing, you agree to our{" "}
        <a href="#" className="text-decoration-underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-decoration-underline">
          Privacy Policy
        </a>
        .
      </p>

      <p className="text-center text-muted small">🔒 Your data is secure.</p>
    </form>
  );
}
