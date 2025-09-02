import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../lib/api';
import './CourseForm.css';

const CourseForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    code: '',
    title: '',
    description: '',
    credits: '',
    department: ''
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (isEditMode) {
      fetchCourse();
    }
  }, [id]);

  const fetchCourse = async () => {
    try {
      setFetching(true);
      const response = await api.get(`/api/courses/${id}`);
      const course = response.data;
      setFormData({
        code: course.code || '',
        title: course.title || '',
        description: course.description || '',
        credits: course.credits || '',
        department: course.department || ''
      });
    } catch (err) {
      setError('⚠️ Failed to fetch course details. Please try again.');
      console.error('Error fetching course:', err);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.code.trim()) {
      errors.code = 'Course code is required';
    } else if (formData.code.length < 3 || formData.code.length > 10) {
      errors.code = 'Must be 3–10 characters';
    }

    if (!formData.title.trim()) {
      errors.title = 'Course title is required';
    } else if (formData.title.length < 5 || formData.title.length > 100) {
      errors.title = 'Must be 5–100 characters';
    }

    if (formData.description && formData.description.length > 500) {
      errors.description = 'Description cannot exceed 500 characters';
    }

    if (!formData.credits) {
      errors.credits = 'Credits are required';
    } else if (isNaN(formData.credits) || formData.credits < 1 || formData.credits > 6) {
      errors.credits = 'Must be a number between 1 and 6';
    }

    if (!formData.department.trim()) {
      errors.department = 'Department is required';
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

      const courseData = { ...formData, credits: parseInt(formData.credits) };

      if (isEditMode) {
        await api.put(`/api/courses/${id}`, courseData);
      } else {
        await api.post('/api/courses', courseData);
      }

      navigate('/courses');
    } catch (err) {
      setError(err.response?.data?.message || '⚠️ Course Code already exists.');
      console.error('Error saving course:', err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="courseform-loading">
        <div className="loader"></div>
        <p>Loading course details...</p>
      </div>
    );
  }

  return (
    <div className="courseform-container">
      <div className="form-header">
        <h2>{isEditMode ? '✏️ Edit Course' : '➕ Add New Course'}</h2>
        <Link to="/courses" className="back-btn">← Back to Courses</Link>
      </div>

      {error && <div className="error-box">{error}</div>}

      <form className="course-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Course Code *</label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleInputChange}
              placeholder="e.g., CS11012"
              className={validationErrors.code ? 'invalid' : ''}
            />
            {validationErrors.code && <small className="error-text">{validationErrors.code}</small>}
          </div>

          <div className="form-group">
            <label>Credits *</label>
            <input
              type="number"
              name="credits"
              value={formData.credits}
              onChange={handleInputChange}
              placeholder="e.g., 2"
              min="1"
              max="6"
              className={validationErrors.credits ? 'invalid' : ''}
            />
            {validationErrors.credits && <small className="error-text">{validationErrors.credits}</small>}
          </div>
        </div>

        <div className="form-group">
          <label>Course Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Mathametics for Computer Science"
            className={validationErrors.title ? 'invalid' : ''}
          />
          {validationErrors.title && <small className="error-text">{validationErrors.title}</small>}
        </div>

        <div className="form-group">
          <label>Department *</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            placeholder="e.g., Software Engineering"
            className={validationErrors.department ? 'invalid' : ''}
          />
          {validationErrors.department && <small className="error-text">{validationErrors.department}</small>}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="3"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Brief description of the course..."
            className={validationErrors.description ? 'invalid' : ''}
          />
          {validationErrors.description && <small className="error-text">{validationErrors.description}</small>}
          <small className="hint">Max 250 characters</small>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Saving...' : isEditMode ? 'Update Course' : 'Create Course'}
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/courses')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;