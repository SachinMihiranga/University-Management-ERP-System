// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Table, Button, Badge, Alert, Spinner, Form, InputGroup, Modal, Pagination, Toast, ToastContainer } from 'react-bootstrap';
// import { Link, useNavigate } from 'react-router-dom';
// import api from '../../lib/api';
// import { useAuth } from '../../lib/auth';

// const StudentList = () => {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [query, setQuery] = useState('');
//   const [sortKey, setSortKey] = useState('studentId');
//   const [sortDir, setSortDir] = useState('asc');
//   const [page, setPage] = useState(1);
//   const [pageSize, setPageSize] = useState(5);
//   const [showDelete, setShowDelete] = useState(false);
//   const [pendingDeleteId, setPendingDeleteId] = useState(null);
//   const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });
//   const navigate = useNavigate();
//   const { auth } = useAuth();

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   const fetchStudents = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/api/students');
//       setStudents(response.data);
//       setError(null);
//     } catch (err) {
//       setError('Failed to fetch students. Please try again.');
//       console.error('Error fetching students:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await api.delete(`/api/students/${id}`);
//       setStudents(students.filter(student => student.id !== id));
//       setToast({ show: true, message: 'Student deleted successfully', variant: 'success' });
//       setError(null);
//     } catch (err) {
//       setError('Failed to delete student. Please try again.');
//       setToast({ show: true, message: 'Failed to delete student', variant: 'danger' });
//       console.error('Error deleting student:', err);
//     }
//   };

//   const requestDelete = (id) => { setPendingDeleteId(id); setShowDelete(true); };
//   const confirmDelete = () => { if (pendingDeleteId) { handleDelete(pendingDeleteId); } setShowDelete(false); setPendingDeleteId(null); };
//   const cancelDelete = () => { setShowDelete(false); setPendingDeleteId(null); };

//   const toggleSort = (key) => {
//     if (sortKey === key) {
//       setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
//     } else {
//       setSortKey(key);
//       setSortDir('asc');
//     }
//   };

//   const sortedFiltered = students
//     .filter((s) => {
//       const text = `${s.firstName} ${s.lastName} ${s.email} ${s.studentId}`.toLowerCase();
//       return text.includes(query.toLowerCase());
//     })
//     .sort((a, b) => {
//       const dir = sortDir === 'asc' ? 1 : -1;
//       const getVal = (obj) => {
//         if (sortKey === 'name') return `${obj.firstName} ${obj.lastName}`.toLowerCase();
//         return (obj[sortKey] ?? '').toString().toLowerCase();
//       };
//       const av = getVal(a);
//       const bv = getVal(b);
//       if (av < bv) return -1 * dir;
//       if (av > bv) return 1 * dir;
//       return 0;
//     });

//   const totalPages = Math.max(1, Math.ceil(sortedFiltered.length / pageSize));
//   const currentPage = Math.min(page, totalPages);
//   const startIdx = (currentPage - 1) * pageSize;
//   const pageItems = sortedFiltered.slice(startIdx, startIdx + pageSize);
//   const goTo = (p) => { if (p >= 1 && p <= totalPages) setPage(p); };

//   const handleEdit = (id) => {
//     navigate(`/students/edit/${id}`);
//   };

//   if (loading) {
//     return (
//       <Container>
//         <div className="text-center">
//           <Spinner animation="border" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </Spinner>
//         </div>
//       </Container>
//     );
//   }

//   return (
//     <Container>
//       <Row className="mb-4">
//         <Col>
//           <div className="d-flex justify-content-between align-items-center">
//             <h2>Student Management</h2>
//             {auth?.role === 'ADMIN' && (
//               <Button as={Link} to="/students/add" variant="success">
//                 + Add New Student
//               </Button>
//             )}
//           </div>
//         </Col>
//       </Row>

//       <Row className="mb-3">
//         <Col md={6}>
//           <InputGroup>
//             <InputGroup.Text>Search</InputGroup.Text>
//             <Form.Control
//               placeholder="Search by name, email, or student ID"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//             />
//           </InputGroup>
//         </Col>
//         <Col md={3} className="mt-2 mt-md-0">
//           <Form.Select value={pageSize} onChange={(e) => { setPageSize(parseInt(e.target.value)); setPage(1); }}>
//             <option value={5}>5 per page</option>
//             <option value={10}>10 per page</option>
//             <option value={20}>20 per page</option>
//           </Form.Select>
//         </Col>
//       </Row>

//       {error && (
//         <Alert variant="danger" dismissible onClose={() => setError(null)}>
//           {error}
//         </Alert>
//       )}

//       <Card>
//         <Card.Header>
//           <h5 className="mb-0">All Students ({students.length})</h5>
//         </Card.Header>
//         <Card.Body>
//           {students.length === 0 ? (
//             <div className="text-center py-4">
//               <p className="text-muted">No students found. Add your first student!</p>
//               {auth?.role === 'ADMIN' && (
//                 <Button as={Link} to="/students/add" variant="success">
//                   Add Student
//                 </Button>
//               )}
//             </div>
//                      ) : (
//              <>
//                <Table responsive striped bordered hover>
//                  <thead>
//                    <tr>
//                      <th role="button" onClick={() => toggleSort('studentId')}>Student ID {sortKey==='studentId' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
//                      <th role="button" onClick={() => toggleSort('name')}>Name {sortKey==='name' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
//                      <th role="button" onClick={() => toggleSort('email')}>Email {sortKey==='email' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
//                      <th>Major</th>
//                      <th>Year Level</th>
//                      <th>Phone</th>
//                      <th>Actions</th>
//                    </tr>
//                  </thead>
//                  <tbody>
//                    {pageItems.map((student) => (
//                      <tr key={student.id}>
//                        <td>
//                          <Badge bg="info" className="fs-6">
//                            {student.studentId}
//                          </Badge>
//                        </td>
//                        <td>
//                          <strong>{student.firstName} {student.lastName}</strong>
//                        </td>
//                        <td>
//                          <small>{student.email}</small>
//                        </td>
//                        <td>
//                          <Badge bg="primary">{student.major || 'Not specified'}</Badge>
//                        </td>
//                        <td>
//                          <Badge bg="success">Year {student.yearLevel || 'Not specified'}</Badge>
//                        </td>
//                        <td>
//                          <small className="text-muted">
//                            {student.phone || 'Not provided'}
//                          </small>
//                        </td>
//                        <td>
//                          <div className="d-flex gap-2">
//                            <Button
//                              size="sm"
//                              variant="outline-info"
//                              as={Link}
//                              to={`/students/${student.studentId}/grades`}
//                            >
//                              View Grades
//                            </Button>
//                            {auth?.role === 'ADMIN' && (
//                              <>
//                                <Button
//                                  size="sm"
//                                  variant="outline-primary"
//                                  onClick={() => handleEdit(student.id)}
//                                >
//                                  Edit
//                                </Button>
//                                <Button
//                                  size="sm"
//                                  variant="outline-danger"
//                                  onClick={() => requestDelete(student.id)}
//                                >
//                                  Delete
//                                </Button>
//                              </>
//                            )}
//                          </div>
//                        </td>
//                      </tr>
//                    ))}
//                  </tbody>
//                </Table>

//                <div className="d-flex justify-content-between align-items-center mt-3">
//                  <small className="text-muted">Page {currentPage} of {totalPages} • {sortedFiltered.length} results</small>
//                  <Pagination className="mb-0">
//                    <Pagination.First onClick={() => goTo(1)} disabled={currentPage===1} />
//                    <Pagination.Prev onClick={() => goTo(currentPage-1)} disabled={currentPage===1} />
//                    {[...Array(totalPages)].map((_, idx) => (
//                      <Pagination.Item key={idx+1} active={idx+1===currentPage} onClick={() => goTo(idx+1)}>
//                        {idx+1}
//                      </Pagination.Item>
//                    ))}
//                    <Pagination.Next onClick={() => goTo(currentPage+1)} disabled={currentPage===totalPages} />
//                    <Pagination.Last onClick={() => goTo(totalPages)} disabled={currentPage===totalPages} />
//                  </Pagination>
//                </div>
//              </>
//            )}
//         </Card.Body>
//       </Card>

//       <Modal show={showDelete} onHide={cancelDelete} centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Confirm Delete</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           Are you sure you want to delete this student? This action cannot be undone.
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={cancelDelete}>Cancel</Button>
//           <Button variant="danger" onClick={confirmDelete}>Delete</Button>
//         </Modal.Footer>
//       </Modal>

//       <ToastContainer position="bottom-end" className="p-3">
//         <Toast bg={toast.variant} onClose={() => setToast({ ...toast, show: false })} show={toast.show} delay={2500} autohide>
//           <Toast.Body className="text-white">{toast.message}</Toast.Body>
//         </Toast>
//       </ToastContainer>
//     </Container>
//   );
// };

// export default StudentList;

import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Badge,
  Alert,
  Spinner,
  Form,
  InputGroup,
  Modal,
  Pagination,
  Toast,
  ToastContainer,
} from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import { useAuth } from '../../lib/auth';
import './StudentList.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('studentId');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [showDelete, setShowDelete] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });
  const navigate = useNavigate();
  const { auth } = useAuth();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/students');
      setStudents(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch students. Please try again.');
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/students/${id}`);
      setStudents(students.filter((student) => student.id !== id));
      setToast({ show: true, message: 'Student deleted successfully', variant: 'success' });
      setError(null);
    } catch (err) {
      setError('Failed to delete student. Please try again.');
      setToast({ show: true, message: 'Failed to delete student', variant: 'danger' });
      console.error('Error deleting student:', err);
    }
  };

  const requestDelete = (id) => {
    setPendingDeleteId(id);
    setShowDelete(true);
  };
  const confirmDelete = () => {
    if (pendingDeleteId) {
      handleDelete(pendingDeleteId);
    }
    setShowDelete(false);
    setPendingDeleteId(null);
  };
  const cancelDelete = () => {
    setShowDelete(false);
    setPendingDeleteId(null);
  };

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedFiltered = students
    .filter((s) => {
      const text = `${s.firstName} ${s.lastName} ${s.email} ${s.studentId}`.toLowerCase();
      return text.includes(query.toLowerCase());
    })
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      const getVal = (obj) => {
        if (sortKey === 'name') return `${obj.firstName} ${obj.lastName}`.toLowerCase();
        return (obj[sortKey] ?? '').toString().toLowerCase();
      };
      const av = getVal(a);
      const bv = getVal(b);
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(sortedFiltered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * pageSize;
  const pageItems = sortedFiltered.slice(startIdx, startIdx + pageSize);
  const goTo = (p) => {
    if (p >= 1 && p <= totalPages) setPage(p);
  };

  const handleEdit = (id) => {
    navigate(`/students/edit/${id}`);
  };

  if (loading) {
    return (
      <Container className="student-list-container">
        <div className="text-center my-5">
          <Spinner animation="border" role="status" />
        </div>
      </Container>
    );
  }

  return (
    <Container className="student-list-container">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="student-list-title">🎓 Student Management</h2>
        </Col>
        <Col className="text-end">
          {auth?.role === 'ADMIN' && (
            <Button as={Link} to="/students/add" className="add-student-btn">
              + Add New Student
            </Button>
          )}
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text>Search</InputGroup.Text>
            <Form.Control
              placeholder="Search by name, email, or student ID"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={3} className="mt-2 mt-md-0">
          <Form.Select
            value={pageSize}
            onChange={(e) => {
              setPageSize(parseInt(e.target.value));
              setPage(1);
            }}
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
          </Form.Select>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Card className="student-card">
        <Card.Header>
          <h5 className="mb-0">All Students ({students.length})</h5>
        </Card.Header>
        <Card.Body>
          {students.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No students found. Add your first student!</p>
              {auth?.role === 'ADMIN' && (
                <Button as={Link} to="/students/add" className="add-student-btn">
                  Add Student
                </Button>
              )}
            </div>
          ) : (
            <>
              <Table responsive striped bordered hover className="student-table">
                <thead>
                  <tr>
                    <th role="button" onClick={() => toggleSort('studentId')}>
                      Student ID {sortKey === 'studentId' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th role="button" onClick={() => toggleSort('name')}>
                      Name {sortKey === 'name' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th role="button" onClick={() => toggleSort('email')}>
                      Email {sortKey === 'email' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th>Major</th>
                    <th>Year Level</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <Badge bg="info" className="fs-6">
                          {student.studentId}
                        </Badge>
                      </td>
                      <td>
                        <strong>{student.firstName} {student.lastName}</strong>
                      </td>
                      <td>
                        <small>{student.email}</small>
                      </td>
                      <td>
                        <Badge bg="primary">{student.major || 'Not specified'}</Badge>
                      </td>
                      <td>
                        <Badge bg="success">Year {student.yearLevel || 'Not specified'}</Badge>
                      </td>
                      <td>
                        <small className="text-muted">
                          {student.phone || 'Not provided'}
                        </small>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <Button
                            size="sm"
                            variant="outline-info"
                            as={Link}
                            to={`/students/${student.studentId}/grades`}
                          >
                            View Grades
                          </Button>
                          {auth?.role === 'ADMIN' && (
                            <>
                              <Button
                                size="sm"
                                className="edit-btn"
                                onClick={() => handleEdit(student.id)}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                className="delete-btn"
                                onClick={() => requestDelete(student.id)}
                              >
                                Delete
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="d-flex justify-content-between align-items-center mt-3">
                <small className="text-muted">
                  Page {currentPage} of {totalPages} • {sortedFiltered.length} results
                </small>
                <Pagination className="mb-0">
                  <Pagination.First onClick={() => goTo(1)} disabled={currentPage === 1} />
                  <Pagination.Prev onClick={() => goTo(currentPage - 1)} disabled={currentPage === 1} />
                  {[...Array(totalPages)].map((_, idx) => (
                    <Pagination.Item
                      key={idx + 1}
                      active={idx + 1 === currentPage}
                      onClick={() => goTo(idx + 1)}
                    >
                      {idx + 1}
                    </Pagination.Item>
                  ))}
                  <Pagination.Next onClick={() => goTo(currentPage + 1)} disabled={currentPage === totalPages} />
                  <Pagination.Last onClick={() => goTo(totalPages)} disabled={currentPage === totalPages} />
                </Pagination>
              </div>
            </>
          )}
        </Card.Body>
      </Card>

      <Modal show={showDelete} onHide={cancelDelete} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this student? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={cancelDelete}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          bg={toast.variant}
          onClose={() => setToast({ ...toast, show: false })}
          show={toast.show}
          delay={2500}
          autohide
        >
          <Toast.Body className="text-white">{toast.message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
};

export default StudentList;