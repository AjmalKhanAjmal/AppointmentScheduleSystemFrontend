import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import axios from "axios";
import { useAuth } from "../../context/UseContext";


const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { isLoggedIn, user, token, setIsLoggedIn, setToken, setUser } = useAuth();

  const navigate = useNavigate();

  const onclickHandler = async (e) => {
    e.preventDefault(); // ✅ VERY IMPORTANT

    setError("");

    try {
      const payload = {
        name,
        email,
        password,
      };

      const res = await axios.post(
        "http://localhost:3001/api/auth/user/register",
        payload
      );

      // ✅ success
      alert(res.data.message || "Registered successfully");

      
    
      navigate("/login"); // redirect to login
    } catch (err) {
      // ✅ handle backend errors
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="register-container">
      <div className="left-panel">
        <h1>Hospito</h1>
        <p>
          Manage hospitals, doctors, and appointments — all in one secure place.
        </p>
      </div>

      <div className="right-panel">
        <div className="middle-register">
          <h3>Register</h3>
          <p>Please sign up to book an appointment</p>

          <form onSubmit={onclickHandler}>
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="error-text">{error}</p>}

            <button type="submit">Register</button>
          </form>

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
