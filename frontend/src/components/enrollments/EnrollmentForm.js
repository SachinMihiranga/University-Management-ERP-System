 
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../lib/api';
import { useAuth } from '../../lib/auth';
import './EnrollmentForm.css';

const EnrollmentForm = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: '',
    status: 'ENROLLED'
  });

  useEffect(() => {
    if (auth?.role !== 'ADMIN') {
      navigate('/enrollments');
      return;
    }
    fetchData();
  }, [auth, navigate]);

  const fetchData = async () => {
    try {
      setFetching(true);
      const [studentsRes, coursesRes] = await Promise.all([
        api.get('/api/students'),
        api.get('/api/courses')
      ]);
      setStudents(studentsRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      setError('⚠️ Failed to fetch data. Please try again.');
      console.error('Error fetching data:', err);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.studentId) {
      setError('Please select a student');
      return false;
    }
    if (!formData.courseId) {
      setError('Please select a course');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    try {
      setLoading(true);
      await api.post('/api/enrollments', formData);
      navigate('/enrollments');
    } catch (err) {
      setError(err.response?.data?.message || '⚠️ Failed to create enrollment. Please try again.');
      console.error('Error creating enrollment:', err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="enrollment-loading">
        <div className="loader"></div>
        <p>Loading enrollment form...</p>
      </div>
    );
  }

  if (auth?.role !== 'ADMIN') {
    return (
      <div className="enrollment-container">
        <div className="error-box">⚠️ Access denied. Admin privileges required.</div>
      </div>
    );
  }

  return (
    <div className="enrollment-container">
      <div className="form-header">
        <h2>➕ New Enrollment</h2>
        <Link to="/enrollments" className="back-btn">← Back to Enrollments</Link>
      </div>

      {error && <div className="error-box">{error}</div>}

      <form className="enrollment-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Student *</label>
            <select
              name="studentId"
              value={formData.studentId}
              onChange={handleInputChange}
              className={!formData.studentId && error ? 'invalid' : ''}
              required
            >
              <option value="">Select a student</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.studentId} - {student.firstName} {student.lastName} ({student.major})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Course *</label>
            <select
              name="courseId"
              value={formData.courseId}
              onChange={handleInputChange}
              className={!formData.courseId && error ? 'invalid' : ''}
              required
            >
              <option value="">Select a course</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.code} - {course.title} ({course.credits} credits)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Enrollment Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
          >
            <option value="ENROLLED">ENROLLED</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="DROPPED">DROPPED</option>
          </select>
          <small className="hint">You can change this status later</small>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Creating...' : 'Confirm Enrollment'}
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/enrollments')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EnrollmentForm;