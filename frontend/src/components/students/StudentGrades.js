import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Alert, Badge, Spinner } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import api from '../../lib/api';
import { useAuth } from '../../lib/auth';

const StudentGrades = () => {
    const { studentId } = useParams();
    const [student, setStudent] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingGrade, setEditingGrade] = useState(null);
    const [gradeForm, setGradeForm] = useState({ grade: '', score: '' });

    const { auth } = useAuth();

    useEffect(() => {
        fetchStudentData();
    }, [studentId]);

    const fetchStudentData = async () => {
        try {
            const [studentRes, enrollmentsRes] = await Promise.all([
                api.get(`/api/students/studentId/${studentId}`),
                api.get(`/api/enrollments/student/${studentId}`)
            ]);
            setStudent(studentRes.data);
            setEnrollments(enrollmentsRes.data);
            setLoading(false);
        } catch (error) {
            setError('Failed to fetch student data');
            setLoading(false);
        }
    };

    const handleGradeEdit = (enrollment) => {
        setEditingGrade(enrollment.id);
        setGradeForm({
            grade: enrollment.grade || '',
            score: enrollment.score || ''
        });
    };

    const handleGradeSave = async (enrollmentId) => {
        try {
            await api.put(`/api/enrollments/${enrollmentId}/grade`, gradeForm);
            setEditingGrade(null);
            fetchStudentData(); // Refresh data
        } catch (error) {
            setError('Failed to update grade');
        }
    };

    const handleGradeCancel = () => {
        setEditingGrade(null);
        setGradeForm({ grade: '', score: '' });
    };

    const getGradeColor = (grade) => {
        if (grade === 'A' || grade === 'A+') return 'success';
        if (grade === 'B' || grade === 'B+') return 'primary';
        if (grade === 'C' || grade === 'C+') return 'warning';
        if (grade === 'D' || grade === 'F') return 'danger';
        return 'secondary';
    };

    const getStatusBadge = (status) => {
        const variants = {
            'ENROLLED': 'info',
            'IN_PROGRESS': 'warning',
            'COMPLETED': 'success',
            'DROPPED': 'danger'
        };
        return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
    };

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Alert variant="danger" dismissible onClose={() => setError(null)}>
                    {error}
                </Alert>
            </Container>
        );
    }

    if (!student) {
        return (
            <Container>
                <Alert variant="warning">Student not found</Alert>
            </Container>
        );
    }

    return (
        <Container>
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-center">
                        <h2>Student Grades: {student.firstName} {student.lastName}</h2>
                        <Button as={Link} to="/students" variant="outline-secondary">
                            ← Back to Students
                        </Button>
                    </div>
                </Col>
            </Row>

            {/* Student Information Card */}
            <Card className="mb-4">
                <Card.Header>
                    <h5 className="mb-0">Student Information</h5>
                </Card.Header>
                <Card.Body>
                    <Row>
                        <Col md={6}>
                            <p><strong>Student ID:</strong> {student.studentId}</p>
                            <p><strong>Email:</strong> {student.email}</p>
                            <p><strong>Major:</strong> {student.major}</p>
                        </Col>
                        <Col md={6}>
                            <p><strong>Year Level:</strong> {student.yearLevel}</p>
                            <p><strong>Phone:</strong> {student.phone}</p>
                            <p><strong>Address:</strong> {student.address}</p>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {/* Grades Table */}
            <Card>
                <Card.Header>
                    <h5 className="mb-0">Academic Record</h5>
                </Card.Header>
                <Card.Body>
                    {enrollments.length === 0 ? (
                        <Alert variant="info">No courses enrolled yet.</Alert>
                    ) : (
                        <Table responsive striped bordered hover>
                            <thead>
                                <tr>
                                    <th>Course Code</th>
                                    <th>Course Title</th>
                                    <th>Credits</th>
                                    <th>Status</th>
                                    <th>Grade</th>
                                    <th>Score</th>
                                    <th>Enrollment Date</th>
                                    {auth?.role === 'ADMIN' && <th>Actions</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {enrollments.map((enrollment) => (
                                    <tr key={enrollment.id}>
                                        <td>{enrollment.course.code}</td>
                                        <td>{enrollment.course.title}</td>
                                        <td>{enrollment.course.credits}</td>
                                        <td>{getStatusBadge(enrollment.status)}</td>
                                        <td>
                                            {editingGrade === enrollment.id ? (
                                                <Form.Control
                                                    type="text"
                                                    value={gradeForm.grade}
                                                    onChange={(e) => setGradeForm({...gradeForm, grade: e.target.value})}
                                                    placeholder="A, B+, C, etc."
                                                />
                                            ) : (
                                                enrollment.grade ? (
                                                    <Badge bg={getGradeColor(enrollment.grade)}>
                                                        {enrollment.grade}
                                                    </Badge>
                                                ) : (
                                                    <span className="text-muted">Not graded</span>
                                                )
                                            )}
                                        </td>
                                        <td>
                                            {editingGrade === enrollment.id ? (
                                                <Form.Control
                                                    type="number"
                                                    step="0.1"
                                                    min="0"
                                                    max="100"
                                                    value={gradeForm.score}
                                                    onChange={(e) => setGradeForm({...gradeForm, score: e.target.value})}
                                                    placeholder="0-100"
                                                />
                                            ) : (
                                                enrollment.score ? (
                                                    <span>{enrollment.score}%</span>
                                                ) : (
                                                    <span className="text-muted">No score</span>
                                                )
                                            )}
                                        </td>
                                        <td>{new Date(enrollment.enrollmentDate).toLocaleDateString()}</td>
                                        {auth?.role === 'ADMIN' && (
                                            <td>
                                                {editingGrade === enrollment.id ? (
                                                    <div className="d-flex gap-1">
                                                        <Button
                                                            size="sm"
                                                            variant="success"
                                                            onClick={() => handleGradeSave(enrollment.id)}
                                                        >
                                                            Save
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="secondary"
                                                            onClick={handleGradeCancel}
                                                        >
                                                            Cancel
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <Button
                                                        size="sm"
                                                        variant="outline-primary"
                                                        onClick={() => handleGradeEdit(enrollment)}
                                                    >
                                                        Edit Grade
                                                    </Button>
                                                )}
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default StudentGrades;
