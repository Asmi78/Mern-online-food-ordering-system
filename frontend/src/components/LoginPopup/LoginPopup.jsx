import React, { useState, useContext } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import axios from "axios";

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login"); // "Login" | "Sign Up" | "Forgot Password"

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [forgotEmail, setForgotEmail] = useState("");

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    let endpoint = currState === "Login" ? "/api/user/login" : "/api/user/register";

    try {
      const response = await axios.post(`${url}${endpoint}`, data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setShowLogin(false);
      } else {
        alert(response.data.message);
      }
    } catch ( Error) {
      alert("Something went wrong. Please try again.");
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${url}/api/user/forgot-password`, { email: forgotEmail });
      alert(res.data.message);
      setCurrState("Login"); // Back to login after request
    } catch ( Error) {
      alert("Failed to send reset instructions.");
    }
  };

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="close" />
        </div>

        {currState === "Forgot Password" ? (
          <div className='login-popup-inputs'>
            <input
              type="email"
              placeholder="Enter your email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              required
            />
            <button onClick={handleForgotPassword} type="submit">Send Reset Link</button>
            <p>
              Back to <span onClick={() => setCurrState("Login")}>Login</span>
            </p>
          </div>
        ) : (
          <>
            <div className="login-popup-inputs">
              {currState === "Sign Up" && (
                <input
                  name='name'
                  onChange={onChangeHandler}
                  value={data.name}
                  type="text"
                  placeholder='Your name'
                  required
                />
              )}
              <input
                name='email'
                onChange={onChangeHandler}
                value={data.email}
                type="email"
                placeholder='Your email'
                required
              />
              <input
                name='password'
                onChange={onChangeHandler}
                value={data.password}
                type="password"
                placeholder='Your password'
                required
              />
            </div>
            <button type='submit'>
              {currState === "Sign Up" ? "Create Account" : "Login"}
            </button>

            {currState === "Login" && (
              <p className='forgot-link' onClick={() => setCurrState("Forgot Password")}>
                Forgot Password?
              </p>
            )}

            <div className="login-popup-condition">
              <input type="checkbox" required />
              <p>By continuing, I agree to the terms of use and privacy policy</p>
            </div>

            {currState === "Login" ? (
              <p>Create a new account? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
            ) : (
              <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></p>
            )}
          </>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
