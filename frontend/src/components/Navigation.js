import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import "./Navigation.css";

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const isActive = (path) => (location.pathname === path ? "nav-active" : "");

  return (
    <header className="nav-header">
      <div className="nav-logo">
        <Link to="/">🎓 UMS</Link>
      </div>
      <nav className="nav-links">
        <Link to="/" className={isActive("/")}>
          Home
        </Link>
        <Link to="/dashboard" className={isActive("/dashboard")}>
          Dashboard
        </Link>

        <div className="nav-dropdown">
          <span>Courses ▾</span>
          <div className="dropdown-content">
            <Link to="/courses">View All Courses</Link>
            {(auth?.role === "ADMIN" || auth?.role === "LECTURER") && (
              <Link to="/courses/add">Add New Course</Link>
            )}
          </div>
        </div>

        {auth?.role === "ADMIN" && (
          <div className="nav-dropdown">
            <span>Students ▾</span>
            <div className="dropdown-content">
              <Link to="/students">View All Students</Link>
              <Link to="/students/add">Add New Student</Link>
            </div>
          </div>
        )}

        <div className="nav-dropdown">
          <span>Enrollments ▾</span>
          <div className="dropdown-content">
            <Link to="/enrollments">View All Enrollments</Link>
            <Link to="/enrollments/add">New Enrollment</Link>
          </div>
        </div>
      </nav>

      <div className="nav-auth">
        {!auth?.token ? (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        ) : (
          <>
            <span className="user-info">
              {auth.username} ({auth.role})
            </span>
            <button
              className="logout-btn"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Navigation;
