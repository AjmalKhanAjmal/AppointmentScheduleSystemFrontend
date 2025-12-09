import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';
import axios from 'axios';


const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, seterror] = useState("")
  const navigate = useNavigate()


  const onclickHandler = async (e) => {
    console.log(email, name, password)
  };

  return (
    <div className="register-container">
      <div className="left-panel">
        <h1>Hospito</h1>
        <p>Manage hospitals, doctors, and appointments — all in one secure place.</p>
      </div>

      <div className="right-panel">
        <div className="middle-register">
          <h3>Register</h3>
          <p>Please sign up to book an appointment</p>

          <form onSubmit={onclickHandler}>
            <label>Full Name</label>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />

            <label>Email</label>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />

            <label>Password</label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            {
              error
            }

            <button type="submit">Register</button>
          </form>

          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
