import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import "./StudentForm.css";

const StudentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    studentId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    major: "",
    yearLevel: "",
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (isEditMode) {
      fetchStudent();
    }
  }, [id]);

  const fetchStudent = async () => {
    try {
      setFetching(true);
      const response = await axios.get(`/api/students/${id}`);
      const student = response.data;
      setFormData({
        studentId: student.studentId || "",
        firstName: student.firstName || "",
        lastName: student.lastName || "",
        email: student.email || "",
        phone: student.phone || "",
        dateOfBirth: student.dateOfBirth
          ? student.dateOfBirth.substring(0, 10)
          : "",
        address: student.address || "",
        major: student.major || "",
        yearLevel: student.yearLevel || "",
      });
    } catch (err) {
      setError("⚠️ Failed to fetch student details. Please try again.");
      console.error("Error fetching student:", err);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.studentId.trim()) {
      errors.studentId = "Student ID is required";
    } else if (formData.studentId.length < 5 || formData.studentId.length > 15) {
      errors.studentId = "Must be 5–15 characters";
    }

    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (formData.phone && !/^[\d\s\-\(\)\+]+$/.test(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }

    if (
      formData.yearLevel &&
      (isNaN(formData.yearLevel) ||
        formData.yearLevel < 1 ||
        formData.yearLevel > 6)
    ) {
      errors.yearLevel = "Year level must be between 1 and 6";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError(null);

      const studentData = {
        ...formData,
        yearLevel: formData.yearLevel ? parseInt(formData.yearLevel) : null,
      };

      if (isEditMode) {
        await axios.put(`/api/students/${id}`, studentData);
      } else {
        await axios.post("/api/students", studentData);
      }

      navigate("/students");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "⚠️ Failed to save student. Please try again."
      );
      console.error("Error saving student:", err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="studentform-loading">
        <div className="loader"></div>
        <p>Loading student details...</p>
      </div>
    );
  }

  return (
    <div className="studentform-container">
      <div className="form-header">
        <h2>{isEditMode ? "✏️ Edit Student" : "➕ Add New Student"}</h2>
        <Link to="/students" className="back-btn">
          ← Back to Students
        </Link>
      </div>

      {error && <div className="error-box">{error}</div>}

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Student ID *</label>
            <input
              type="text"
              name="studentId"
              value={formData.studentId}
              onChange={handleInputChange}
              placeholder="e.g., STU001"
              className={validationErrors.studentId ? "invalid" : ""}
            />
            {validationErrors.studentId && (
              <small className="error-text">{validationErrors.studentId}</small>
            )}
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g., student@university.edu"
              className={validationErrors.email ? "invalid" : ""}
            />
            {validationErrors.email && (
              <small className="error-text">{validationErrors.email}</small>
            )}
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="e.g., John"
              className={validationErrors.firstName ? "invalid" : ""}
            />
            {validationErrors.firstName && (
              <small className="error-text">{validationErrors.firstName}</small>
            )}
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="e.g., Doe"
              className={validationErrors.lastName ? "invalid" : ""}
            />
            {validationErrors.lastName && (
              <small className="error-text">{validationErrors.lastName}</small>
            )}
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="e.g., 555-0101"
              className={validationErrors.phone ? "invalid" : ""}
            />
            {validationErrors.phone && (
              <small className="error-text">{validationErrors.phone}</small>
            )}
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Major</label>
            <input
              type="text"
              name="major"
              value={formData.major}
              onChange={handleInputChange}
              placeholder="e.g., Computer Science"
            />
          </div>

          <div className="form-group">
            <label>Year Level</label>
            <input
              type="number"
              name="yearLevel"
              value={formData.yearLevel}
              onChange={handleInputChange}
              placeholder="e.g., 2"
              min="1"
              max="6"
              className={validationErrors.yearLevel ? "invalid" : ""}
            />
            {validationErrors.yearLevel && (
              <small className="error-text">
                {validationErrors.yearLevel}
              </small>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            rows="2"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="e.g., 123 Main St, City, State"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading
              ? "Saving..."
              : isEditMode
              ? "Update Student"
              : "Create Student"}
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;