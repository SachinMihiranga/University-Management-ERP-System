// import React, { useState, useEffect } from 'react';
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Table,
//   Button,
//   Badge,
//   Alert,
//   Spinner,
//   Form,
// } from 'react-bootstrap';
// import { Link } from 'react-router-dom';
// import api from '../../lib/api';
// import { useAuth } from '../../lib/auth';
// import './EnrollmentList.css';

// const EnrollmentList = () => {
//   const [enrollments, setEnrollments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [editingGrade, setEditingGrade] = useState(null);
//   const [gradeForm, setGradeForm] = useState({ grade: '', score: '' });
//   const [editingStatus, setEditingStatus] = useState(null);
//   const [statusForm, setStatusForm] = useState({ status: '' });

//   const { auth } = useAuth();

//   useEffect(() => {
//     fetchEnrollments();
//   }, []);

//   const fetchEnrollments = async () => {
//     try {
//       const response = await api.get('/api/enrollments');
//       setEnrollments(response.data);
//       setLoading(false);
//     } catch (error) {
//       setError('Failed to fetch enrollments');
//       setLoading(false);
//     }
//   };

//   const handleGradeEdit = (enrollment) => {
//     setEditingGrade(enrollment.id);
//     setGradeForm({
//       grade: enrollment.grade || '',
//       score: enrollment.score || '',
//     });
//   };

//   const handleGradeSave = async (enrollmentId) => {
//     try {
//       await api.put(`/api/enrollments/${enrollmentId}/grade`, gradeForm);
//       setEditingGrade(null);
//       fetchEnrollments();
//     } catch (error) {
//       setError('Failed to update grade');
//     }
//   };

//   const handleGradeCancel = () => {
//     setEditingGrade(null);
//     setGradeForm({ grade: '', score: '' });
//   };

//   const handleStatusEdit = (enrollment) => {
//     setEditingStatus(enrollment.id);
//     setStatusForm({ status: enrollment.status });
//   };

//   const handleStatusSave = async (enrollmentId) => {
//     try {
//       await api.put(`/api/enrollments/${enrollmentId}/status`, statusForm);
//       setEditingStatus(null);
//       fetchEnrollments();
//     } catch (error) {
//       setError('Failed to update status');
//     }
//   };

//   const handleStatusCancel = () => {
//     setEditingStatus(null);
//     setStatusForm({ status: '' });
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this enrollment?')) {
//       try {
//         await api.delete(`/api/enrollments/${id}`);
//         fetchEnrollments();
//       } catch (error) {
//         setError('Failed to delete enrollment');
//       }
//     }
//   };

//   const getGradeColor = (grade) => {
//     if (grade === 'A' || grade === 'A+') return 'success';
//     if (grade === 'B' || grade === 'B+') return 'primary';
//     if (grade === 'C' || grade === 'C+') return 'warning';
//     if (grade === 'D' || grade === 'F') return 'danger';
//     return 'secondary';
//   };

//   const getStatusBadge = (status) => {
//     const variants = {
//       ENROLLED: 'info',
//       IN_PROGRESS: 'warning',
//       COMPLETED: 'success',
//       DROPPED: 'danger',
//     };
//     return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
//   };

//   if (loading) {
//     return (
//       <Container className="enrollment-list-container text-center mt-5">
//         <Spinner animation="border" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </Spinner>
//       </Container>
//     );
//   }

//   return (
//     <Container className="enrollment-list-container">
//       <Row className="mb-4">
//         <Col>
//           <div className="list-header">
//             <h2 className="list-title">Enrollment Management</h2>
//             {auth?.role === 'ADMIN' && (
//               <Button as={Link} to="/enrollments/add" className="btn-add">
//                 + New Enrollment
//               </Button>
//             )}
//           </div>
//         </Col>
//       </Row>

//       {error && (
//         <Alert
//           variant="danger"
//           dismissible
//           onClose={() => setError(null)}
//           className="alert-message"
//         >
//           {error}
//         </Alert>
//       )}

//       <Card className="list-card">
//         <Card.Header className="list-card-header">
//           <h5 className="mb-0">All Enrollments ({enrollments.length})</h5>
//         </Card.Header>
//         <Card.Body className="list-card-body">
//           {enrollments.length === 0 ? (
//             <div className="text-center py-4">
//               <p className="text-muted">No enrollments found.</p>
//             </div>
//           ) : (
//             <Table responsive bordered hover className="list-table">
//               <thead>
//                 <tr>
//                   <th>Student</th>
//                   <th>Course</th>
//                   <th>Status</th>
//                   <th>Grade</th>
//                   <th>Score</th>
//                   <th>Enrollment Date</th>
//                   <th className="actions-col">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {enrollments.map((enrollment) => (
//                   <tr key={enrollment.id}>
//                     <td>
//                       <div className="cell-student">
//                         <strong>
//                           {enrollment.student.firstName}{' '}
//                           {enrollment.student.lastName}
//                         </strong>
//                         <br />
//                         <small className="text-muted">
//                           {enrollment.student.studentId}
//                         </small>
//                       </div>
//                     </td>
//                     <td>
//                       <div className="cell-course">
//                         <strong>{enrollment.course.code}</strong>
//                         <br />
//                         <small className="text-muted">
//                           {enrollment.course.title}
//                         </small>
//                       </div>
//                     </td>
//                     <td>
//                       {editingStatus === enrollment.id ? (
//                         <Form.Select
//                           value={statusForm.status}
//                           onChange={(e) =>
//                             setStatusForm({ status: e.target.value })
//                           }
//                           className="form-select-sm"
//                         >
//                           <option value="ENROLLED">ENROLLED</option>
//                           <option value="IN_PROGRESS">IN_PROGRESS</option>
//                           <option value="COMPLETED">COMPLETED</option>
//                           <option value="DROPPED">DROPPED</option>
//                         </Form.Select>
//                       ) : (
//                         getStatusBadge(enrollment.status)
//                       )}
//                     </td>
//                     <td>
//                       {editingGrade === enrollment.id ? (
//                         <Form.Control
//                           type="text"
//                           value={gradeForm.grade}
//                           onChange={(e) =>
//                             setGradeForm({
//                               ...gradeForm,
//                               grade: e.target.value,
//                             })
//                           }
//                           placeholder="A, B+, C..."
//                           className="form-control-sm"
//                         />
//                       ) : enrollment.grade ? (
//                         <Badge bg={getGradeColor(enrollment.grade)}>
//                           {enrollment.grade}
//                         </Badge>
//                       ) : (
//                         <span className="text-muted">Not graded</span>
//                       )}
//                     </td>
//                     <td>
//                       {editingGrade === enrollment.id ? (
//                         <Form.Control
//                           type="number"
//                           step="0.1"
//                           min="0"
//                           max="100"
//                           value={gradeForm.score}
//                           onChange={(e) =>
//                             setGradeForm({
//                               ...gradeForm,
//                               score: e.target.value,
//                             })
//                           }
//                           placeholder="0-100"
//                           className="form-control-sm"
//                         />
//                       ) : enrollment.score ? (
//                         <span>{enrollment.score}%</span>
//                       ) : (
//                         <span className="text-muted">No score</span>
//                       )}
//                     </td>
//                     <td>
//                       {new Date(
//                         enrollment.enrollmentDate
//                       ).toLocaleDateString()}
//                     </td>
//                     <td className="actions-cell">
//                       {auth?.role === 'ADMIN' ? (
//                         <div className="d-flex gap-1 flex-wrap">
//                           {editingGrade === enrollment.id ? (
//                             <>
//                               <Button
//                                 size="sm"
//                                 variant="success"
//                                 onClick={() => handleGradeSave(enrollment.id)}
//                               >
//                                 Save
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="secondary"
//                                 onClick={handleGradeCancel}
//                               >
//                                 Cancel
//                               </Button>
//                             </>
//                           ) : editingStatus === enrollment.id ? (
//                             <>
//                               <Button
//                                 size="sm"
//                                 variant="success"
//                                 onClick={() => handleStatusSave(enrollment.id)}
//                               >
//                                 Save
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="secondary"
//                                 onClick={handleStatusCancel}
//                               >
//                                 Cancel
//                               </Button>
//                             </>
//                           ) : (
//                             <>
//                               <Button
//                                 size="sm"
//                                 variant="outline-primary"
//                                 onClick={() => handleGradeEdit(enrollment)}
//                               >
//                                 Edit Grade
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="outline-warning"
//                                 onClick={() => handleStatusEdit(enrollment)}
//                               >
//                                 Edit Status
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="outline-danger"
//                                 onClick={() =>
//                                   handleDelete(enrollment.id)
//                                 }
//                               >
//                                 Delete
//                               </Button>
//                             </>
//                           )}
//                         </div>
//                       ) : (
//                         <span className="text-muted">View only</span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           )}
//         </Card.Body>
//       </Card>
//     </Container>
//   );
// };

// export default EnrollmentList;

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
import { Link } from 'react-router-dom';
import api from '../../lib/api';
import { useAuth } from '../../lib/auth';
import './EnrollmentList.css';

const EnrollmentList = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingGrade, setEditingGrade] = useState(null);
  const [gradeForm, setGradeForm] = useState({ grade: '', score: '' });
  const [editingStatus, setEditingStatus] = useState(null);
  const [statusForm, setStatusForm] = useState({ status: '' });

  // UI states like StudentList
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('student');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [showDelete, setShowDelete] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });

  const { auth } = useAuth();

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/enrollments');
      setEnrollments(response.data);
      setError(null);
    } catch (error) {
      setError('Failed to fetch enrollments');
    } finally {
      setLoading(false);
    }
  };

  // ========== GRADE / STATUS EDIT ==========
  const handleGradeEdit = (enrollment) => {
    setEditingGrade(enrollment.id);
    setGradeForm({ grade: enrollment.grade || '', score: enrollment.score || '' });
  };
  const handleGradeSave = async (id) => {
    try {
      await api.put(`/api/enrollments/${id}/grade`, gradeForm);
      setEditingGrade(null);
      fetchEnrollments();
      setToast({ show: true, message: 'Grade updated successfully', variant: 'success' });
    } catch {
      setError('Failed to update grade');
      setToast({ show: true, message: 'Failed to update grade', variant: 'danger' });
    }
  };
  const handleGradeCancel = () => {
    setEditingGrade(null);
    setGradeForm({ grade: '', score: '' });
  };

  const handleStatusEdit = (enrollment) => {
    setEditingStatus(enrollment.id);
    setStatusForm({ status: enrollment.status });
  };
  const handleStatusSave = async (id) => {
    try {
      await api.put(`/api/enrollments/${id}/status`, statusForm);
      setEditingStatus(null);
      fetchEnrollments();
      setToast({ show: true, message: 'Status updated successfully', variant: 'success' });
    } catch {
      setError('Failed to update status');
      setToast({ show: true, message: 'Failed to update status', variant: 'danger' });
    }
  };
  const handleStatusCancel = () => {
    setEditingStatus(null);
    setStatusForm({ status: '' });
  };

  // ========== DELETE ==========
  const requestDelete = (id) => {
    setPendingDeleteId(id);
    setShowDelete(true);
  };
  const confirmDelete = async () => {
    if (!pendingDeleteId) return;
    try {
      await api.delete(`/api/enrollments/${pendingDeleteId}`);
      fetchEnrollments();
      setToast({ show: true, message: 'Enrollment deleted successfully', variant: 'success' });
    } catch {
      setError('Failed to delete enrollment');
      setToast({ show: true, message: 'Failed to delete enrollment', variant: 'danger' });
    } finally {
      setShowDelete(false);
      setPendingDeleteId(null);
    }
  };
  const cancelDelete = () => {
    setShowDelete(false);
    setPendingDeleteId(null);
  };

  // ========== SORT & FILTER ==========
  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedFiltered = enrollments
    .filter((e) => {
      const text = `${e.student.firstName} ${e.student.lastName} ${e.course.title} ${e.course.code}`.toLowerCase();
      return text.includes(query.toLowerCase());
    })
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      const getVal = (obj) => {
        switch (sortKey) {
          case 'student':
            return `${obj.student.firstName} ${obj.student.lastName}`.toLowerCase();
          case 'course':
            return obj.course.title.toLowerCase();
          case 'status':
            return obj.status;
          case 'grade':
            return obj.grade || '';
          default:
            return '';
        }
      };
      const av = getVal(a);
      const bv = getVal(b);
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(sortedFiltered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = sortedFiltered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const goTo = (p) => p >= 1 && p <= totalPages && setPage(p);

  // ========== HELPERS ==========
  const getGradeColor = (grade) => {
    if (grade === 'A' || grade === 'A+') return 'success';
    if (grade === 'B' || grade === 'B+') return 'primary';
    if (grade === 'C' || grade === 'C+') return 'warning';
    if (grade === 'D' || grade === 'F') return 'danger';
    return 'secondary';
  };
  const getStatusBadge = (status) => {
    const variants = { ENROLLED: 'info', IN_PROGRESS: 'warning', COMPLETED: 'success', DROPPED: 'danger' };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading) {
    return (
      <Container className="enrollment-list-container text-center my-5">
        <Spinner animation="border" role="status" />
      </Container>
    );
  }

  return (
    <Container className="enrollment-list-container">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="list-title">📚 Enrollment Management</h2>
        </Col>
        <Col className="text-end">
          {auth?.role === 'ADMIN' && (
            <Button as={Link} to="/enrollments/add" className="btn-add">
              + New Enrollment
            </Button>
          )}
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text>Search</InputGroup.Text>
            <Form.Control
              placeholder="Search by student or course"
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

      <Card className="list-card">
        <Card.Header>
          <h5 className="mb-0">All Enrollments ({enrollments.length})</h5>
        </Card.Header>
        <Card.Body>
          {enrollments.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No enrollments found.</p>
            </div>
          ) : (
            <>
              <Table responsive striped bordered hover className="list-table">
                <thead>
                  <tr>
                    <th role="button" onClick={() => toggleSort('student')}>
                      Student {sortKey === 'student' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th role="button" onClick={() => toggleSort('course')}>
                      Course {sortKey === 'course' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th role="button" onClick={() => toggleSort('status')}>
                      Status {sortKey === 'status' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th role="button" onClick={() => toggleSort('grade')}>
                      Grade {sortKey === 'grade' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                    </th>
                    <th>Score</th>
                    <th>Enrollment Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map((enrollment) => (
                    <tr key={enrollment.id}>
                      <td>
                        <strong>{enrollment.student.firstName} {enrollment.student.lastName}</strong>
                        <br />
                        <small className="text-muted">{enrollment.student.studentId}</small>
                      </td>
                      <td>
                        <strong>{enrollment.course.code}</strong>
                        <br />
                        <small className="text-muted">{enrollment.course.title}</small>
                      </td>
                      <td>
                        {editingStatus === enrollment.id ? (
                          <Form.Select
                            value={statusForm.status}
                            onChange={(e) => setStatusForm({ status: e.target.value })}
                            className="form-select-sm"
                          >
                            <option value="ENROLLED">ENROLLED</option>
                            <option value="IN_PROGRESS">IN_PROGRESS</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="DROPPED">DROPPED</option>
                          </Form.Select>
                        ) : (
                          getStatusBadge(enrollment.status)
                        )}
                      </td>
                      <td>
                        {editingGrade === enrollment.id ? (
                          <Form.Control
                            type="text"
                            value={gradeForm.grade}
                            onChange={(e) => setGradeForm({ ...gradeForm, grade: e.target.value })}
                            placeholder="A, B+, C..."
                            className="form-control-sm"
                          />
                        ) : enrollment.grade ? (
                          <Badge bg={getGradeColor(enrollment.grade)}>{enrollment.grade}</Badge>
                        ) : (
                          <span className="text-muted">Not graded</span>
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
                            onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}
                            placeholder="0-100"
                            className="form-control-sm"
                          />
                        ) : enrollment.score ? (
                          <span>{enrollment.score}%</span>
                        ) : (
                          <span className="text-muted">No score</span>
                        )}
                      </td>
                      <td>{new Date(enrollment.enrollmentDate).toLocaleDateString()}</td>
                      <td>
                        {auth?.role === 'ADMIN' ? (
                          <div className="d-flex gap-2 flex-wrap">
                            {editingGrade === enrollment.id ? (
                              <>
                                <Button size="sm" variant="success" onClick={() => handleGradeSave(enrollment.id)}>
                                  Save
                                </Button>
                                <Button size="sm" variant="secondary" onClick={handleGradeCancel}>
                                  Cancel
                                </Button>
                              </>
                            ) : editingStatus === enrollment.id ? (
                              <>
                                <Button size="sm" variant="success" onClick={() => handleStatusSave(enrollment.id)}>
                                  Save
                                </Button>
                                <Button size="sm" variant="secondary" onClick={handleStatusCancel}>
                                  Cancel
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button size="sm" variant="outline-primary" onClick={() => handleGradeEdit(enrollment)}>
                                  Edit Grade
                                </Button>
                                <Button size="sm" variant="outline-warning" onClick={() => handleStatusEdit(enrollment)}>
                                  Edit Status
                                </Button>
                                <Button size="sm" className="delete-btn" onClick={() => requestDelete(enrollment.id)}>
                                  Delete
                                </Button>
                              </>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted">View only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center mt-3">
                <small className="text-muted">
                  Page {currentPage} of {totalPages} • {sortedFiltered.length} results
                </small>
                <Pagination className="mb-0">
                  <Pagination.First onClick={() => goTo(1)} disabled={currentPage === 1} />
                  <Pagination.Prev onClick={() => goTo(currentPage - 1)} disabled={currentPage === 1} />
                  {[...Array(totalPages)].map((_, idx) => (
                    <Pagination.Item key={idx + 1} active={idx + 1 === currentPage} onClick={() => goTo(idx + 1)}>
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

      {/* Delete Modal */}
      <Modal show={showDelete} onHide={cancelDelete} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this enrollment? This action cannot be undone.</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={cancelDelete}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>

      {/* Toast */}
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

export default EnrollmentList;