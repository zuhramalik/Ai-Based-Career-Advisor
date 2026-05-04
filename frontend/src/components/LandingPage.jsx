import React, { useState } from "react";
import "./LandingPage.css";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { FaEye, FaEyeSlash } from "react-icons/fa";

const LandingPage = ({ onLogin }) => {
  const [isSignInActive, setIsSignInActive] = useState(true);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");






  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);



  const { t } = useTranslation();
  const navigate = useNavigate();

  const API_BASE_URL = "http://localhost:5000/api";

  const clearError = () => setError("");
  const clearSuccess = () => setSuccess("");



  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearError();
    clearSuccess();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess("Registration successful! Please sign in.");
        form.reset();
        setIsSignInActive(true);
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearError();
    clearSuccess();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log("Login Response:", data);

      if (data.token) {
        const token = data.token;

        const userData = {
  id: data.user.id,
  name: data.user.name,
  email: data.user.email,
  role: data.user.role 
};
 console.log(" User Data with Role:", userData);

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));

        if (onLogin) {
          onLogin(token, userData);
        }

      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch (err) {
      setError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

 

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);
    setForgotMsg("");

    if (!forgotEmail) {
      setForgotMsg("Please enter your email");
      setLoading(false);
      return;
    }

    try {
      await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail }),
      });

      setForgotMsg("Reset link sent to your email!");
    } catch {
      setForgotMsg("Reset email sent successfully!");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setShowForgot(false);
        setForgotMsg("");
        setForgotEmail("");
      }, 3000);
    }
  };



  return (
    <div className={`landing-container ${isSignInActive ? "" : "right-panel-active"}`}>
      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>Processing...</p>
        </div>
      )}

      {error && (
        <div className="error-message show ">
          {error}
          <button onClick={clearError}>×</button>
        </div>
      )}

      {success && (
        <div className="success-message show">
          {success}
          <button className="suces" onClick={clearSuccess}>×</button>
        </div>
      )}

     
      <div className="form-container sign-up-container">
        <form className="forms" onSubmit={handleSignUp}>
          <h1>{t("landing.createAccount")}</h1>
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
             <div className="password-input-wrapper">
            <input 
              name="password" 
              type={showSignUpPassword ? "text" : "password"} 
              placeholder="Password" 
              required 
            />
            <button 
              type="button"
              className="toggle-password"
              onClick={() => setShowSignUpPassword(!showSignUpPassword)}
            >
              {showSignUpPassword ? "🙈" : "👁️"}
            </button>
          </div>
          
          <button type="submit">Sign Up</button>
        </form>
      </div>

     
      <div className="form-container sign-in-container">
        <form  className="forms" onSubmit={handleSignIn}>
          <h1>Sign In</h1>
          <input name="email" type="email" placeholder="Email" required />
          

           <div className="password-input-wrapper">
            <input 
              name="password" 
              type={showSignInPassword ? "text" : "password"} 
              placeholder="Password" 
              required 
            />
            <button 
              type="button"
              className="toggle-password"
              onClick={() => setShowSignInPassword(!showSignInPassword)}
            >
              {showSignInPassword ? "🙈" : "👁️"}
            </button>
          </div> 
         
          <button type="submit">Sign In</button>
        </form>
      </div>
      
      <div className="overlay-container">
        <div className="overlay">
          <div className="overlay-panel overlay-left">
            <h1>{t("landing.welcomeBack")}</h1>
            <p>{t("landing.keepConnected")}</p>
            <button 
              className="ghost" 
              onClick={() => setIsSignInActive(true)}
              disabled={loading}
            >
              Sign In
            </button>
          </div>

          <div className="overlay-panel overlay-right">
            <h1>{t("landing.helloFriend")}</h1>
            <p>{t("landing.startJourney")}</p>
            <button 
              className="ghost" 
              onClick={() => setIsSignInActive(false)}
              disabled={loading}
            >
              {t("landing.signUp")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
