import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../../lib/api";
import { useAuth } from "../../lib/auth";
import "./CourseList.css";

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { auth } = useAuth();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/courses");
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch courses. Please try again.");
      console.error("Error fetching courses:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await axios.delete(`/api/courses/${id}`);
        setCourses(courses.filter((course) => course.id !== id));
        setError(null);
      } catch (err) {
        setError("Failed to delete course. Please try again.");
        console.error("Error deleting course:", err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/courses/edit/${id}`);
  };

  if (loading) {
    return (
      <Container className="course-list-container">
        <div className="text-center my-5">
          <Spinner animation="border" role="status" />
        </div>
      </Container>
    );
  }

  return (
    <Container className="course-list-container">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="course-list-title">📚 Course Management</h2>
        </Col>
        <Col className="text-end">
          {(auth?.role === "ADMIN" || auth?.role === "LECTURER") && (
            <Button as={Link} to="/courses/add" className="add-course-btn">
              + Add New Course
            </Button>
          )}
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {courses.length === 0 ? (
        <Card className="empty-card">
          <Card.Body className="text-center">
            <p className="text-muted">No courses found. Create your first course!</p>
            <Button as={Link} to="/courses/add" className="add-course-btn">
              Add Course
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {courses.map((course) => (
            <Col md={6} lg={4} key={course.id} className="mb-4">
              <Card className="course-card">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="course-title">{course.title}</h5>
                    <Badge bg="secondary">{course.code}</Badge>
                  </div>
                  <p className="course-department">
                    <Badge bg="info">{course.department}</Badge>
                  </p>
                  <p className="course-description">
                    {course.description
                      ? course.description.length > 80
                        ? `${course.description.substring(0, 80)}...`
                        : course.description
                      : "No description available"}
                  </p>
                  <p>
                    <Badge bg="success">{course.credits} Credits</Badge>
                  </p>

                  {(auth?.role === "ADMIN" || auth?.role === "LECTURER") && (
                    <div className="d-flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="edit-btn"
                        onClick={() => handleEdit(course.id)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        className="delete-btn"
                        onClick={() => handleDelete(course.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default CourseList;
