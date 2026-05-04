



import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* PAGES / COMPONENTS */
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/AdminDashboard";  

import CareerRecommendations from "./components/CareerRecommendations";
import UniversityDetails from "./components/UniversityDetails";

import CollegeExplorer from "./components/CollegeExplorer";
import ProgramDetails from "./components/ProgramDetails";


import Shortlist from "./components/Shortlist";
import PDFReport from "./components/PDFReport";
import SkillDetail from "./components/SkillDetail";
import SkillBuilder from "./components/SkillBuilder";
import NewProgram from "./components/NewProgram";


import UniversitySuggestion from './components/UniversitySuggestion';
// import ProgramDetailsPage from "./components/ProgramDetailsPage";


import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  /* CHECK LOGIN ON REFRESH */
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  /* LOGIN */
  const handleLogin = (token, userData) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
     localStorage.setItem("userId", userData._id || userData.id);
    setIsAuthenticated(true);
    setUser(userData);
  };

  /* LOGOUT */
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
     localStorage.removeItem("userId");
      // localStorage.removeItem("careerRecommendations");                                 //  i added
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Routes>

          {/* LANDING / LOGIN */}
          {/* <Route
            path="/"
            element={
              !isAuthenticated ? (
                <LandingPage onLogin={handleLogin} />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          /> */}
          
<Route
  path="/"
  element={
    !isAuthenticated ? (
      <LandingPage onLogin={handleLogin} />
    ) : (
      <Navigate
        to={user?.role === "admin" ? "/admin/dashboard" : "/dashboard"}
      />
    )
  }
/>










          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <Dashboard user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/" />
              )
            }
          />


           {/* ADMIN DASHBOARD - NEW */}
          <Route
            path="/admin/dashboard"
            element={
              isAuthenticated && user?.role === "admin" ? (
                <AdminDashboard user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/" />
              )
            }
          />

          {/* ================= AI CAREER FLOW ================= */}

          <Route
            path="/career-recommendations"
            element={
              isAuthenticated ? <CareerRecommendations /> : <Navigate to="/" />
            }
          />


{/* i add router  */}
<Route
  path="/university-details/:career"
  element={
    isAuthenticated ? <UniversityDetails /> : <Navigate to="/" />
  }
/>


          <Route
            path="/college-explorer"
            element={
              isAuthenticated ? <CollegeExplorer /> : <Navigate to="/" />
            }
          />


<Route
  path="/new-program"
  element={
    isAuthenticated ? (
      <NewProgram user={user} onLogout={handleLogout} />
    ) : (
      <Navigate to="/" />
    )
  }
/>

{/* 

<Route
  path="/program-details"
  element={
    isAuthenticated ? <ProgramDetails /> : <Navigate to="/" />
  }
/>
  */}




{/* <Route
  path="/program-details"
  element={
    isAuthenticated && user?.role !== "admin" ? (
      <ProgramDetailsPage />
    ) : (
      <Navigate to="/" />
    )
  }
/> */}



          {/* <Route
            path="/program-details"
            element={
              isAuthenticated ? <ProgramDetails /> : <Navigate to="/" />
            }
          /> */}





          <Route path="/university-suggestion" element={<UniversitySuggestion />} />
<Route path="/program-details" element={<ProgramDetails />} />


          <Route
            path="/shortlist"
            element={
              isAuthenticated ? <Shortlist /> : <Navigate to="/" />
            }
          />

          <Route
            path="/pdf-report"
            element={
              isAuthenticated ? <PDFReport /> : <Navigate to="/" />
            }
          />

{/* new added */}
          <Route
  path="/skills/:skillKey"
  element={isAuthenticated ? <SkillDetail /> : <Navigate to="/" />}
/>


          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;


