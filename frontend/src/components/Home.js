// import React from 'react';
// import { Container, Row, Col, Card, Button } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// const Home = () => {
//   return (
//     <Container fluid className="px-0">
//       {/* Hero Section - Full Width */}
//       <Row className="hero-section mb-5">
//         <Col>
//           <div className="text-center py-5">
//             <h1 className="display-3 mb-4 fw-bold">Welcome to University Management System</h1>
//             <p className="lead mb-5 fs-5">
//               A modern, enterprise-level web application for managing university courses, 
//               student registrations, and academic records.
//             </p>
//             <div className="d-flex justify-content-center gap-4 flex-wrap">
//               <Button as={Link} to="/courses" variant="primary" size="lg" className="px-4 py-3">
//                 📚 Manage Courses
//               </Button>
//               <Button as={Link} to="/students" variant="success" size="lg" className="px-4 py-3">
//                 👨‍🎓 Manage Students
//               </Button>
//             </div>
//           </div>
//         </Col>
//       </Row>

//       {/* Features Section */}
//       <Container>
//         <Row className="mb-5">
//           <Col>
//             <h2 className="text-center mb-5 fw-bold">Core Features</h2>
//           </Col>
//         </Row>
        
//         <Row className="g-4 mb-5">
//           <Col lg={4} md={6} className="mb-4">
//             <Card className="h-100 text-center feature-card">
//               <Card.Body className="d-flex flex-column">
//                 <div className="mb-4">
//                   <div className="feature-icon">📚</div>
//                 </div>
//                 <Card.Title className="h4 mb-3 fw-bold">Course Management</Card.Title>
//                 <Card.Text className="flex-grow-1">
//                   Create, update, and manage course offerings with detailed information 
//                   including course codes, titles, descriptions, credits, and departments.
//                 </Card.Text>
//                 <Button as={Link} to="/courses" variant="outline-primary" className="mt-auto">
//                   View Courses
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={4} md={6} className="mb-4">
//             <Card className="h-100 text-center feature-card">
//               <Card.Body className="d-flex flex-column">
//                 <div className="mb-4">
//                   <div className="feature-icon">👨‍🎓</div>
//                 </div>
//                 <Card.Title className="h4 mb-3 fw-bold">Student Management</Card.Title>
//                 <Card.Text className="flex-grow-1">
//                   Maintain comprehensive student records including personal information, 
//                   academic details, and enrollment status across different programs.
//                 </Card.Text>
//                 <Button as={Link} to="/students" variant="outline-success" className="mt-auto">
//                   View Students
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={4} md={6} className="mb-4">
//             <Card className="h-100 text-center feature-card">
//               <Card.Body className="d-flex flex-column">
//                 <div className="mb-4">
//                   <div className="feature-icon">📊</div>
//                 </div>
//                 <Card.Title className="h4 mb-3 fw-bold">Analytics & Reports</Card.Title>
//                 <Card.Text className="flex-grow-1">
//                   Access comprehensive dashboards and reports to monitor academic 
//                   performance, enrollment trends, and institutional metrics.
//                 </Card.Text>
//                 <Button as={Link} to="/dashboard" variant="outline-info" className="mt-auto">
//                   View Dashboard
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>

//         {/* Additional Features Row */}
//         <Row className="g-4 mb-5">
//           <Col lg={6} md={6} className="mb-4">
//             <Card className="h-100 text-center feature-card">
//               <Card.Body className="d-flex flex-column">
//                 <div className="mb-4">
//                   <div className="feature-icon">🎯</div>
//                 </div>
//                 <Card.Title className="h4 mb-3 fw-bold">Enrollment Management</Card.Title>
//                 <Card.Text className="flex-grow-1">
//                   Track student enrollments, manage course registrations, and monitor 
//                   academic progress with real-time updates.
//                 </Card.Text>
//                 <Button as={Link} to="/enrollments" variant="outline-warning" className="mt-auto">
//                   View Enrollments
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={6} md={6} className="mb-4">
//             <Card className="h-100 text-center feature-card">
//               <Card.Body className="d-flex flex-column">
//                 <div className="mb-4">
//                   <div className="feature-icon">📈</div>
//                 </div>
//                 <Card.Title className="h4 mb-3 fw-bold">Performance Tracking</Card.Title>
//                 <Card.Text className="flex-grow-1">
//                   Monitor student grades, track academic performance, and generate 
//                   comprehensive reports for institutional analysis.
//                 </Card.Text>
//                 <Button as={Link} to="/dashboard" variant="outline-secondary" className="mt-auto">
//                   View Analytics
//                 </Button>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </Container>

//       {/* Footer Section */}
//       <Row className="footer-section mt-auto">
//         <Col className="text-center py-4">
//           <p className="text-muted mb-0 fs-6">
//             Built with Spring Boot, React.js, and H2 Database • Modern Enterprise Solution
//           </p>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Home;

import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Home.css'; // Importing separate CSS file

const Home = () => {
  return (
    <Container fluid className="px-0 home-container">
      {/* Hero Section */}
      <Row className="hero-section align-items-center">
        <Col className="text-center">
          <h1 className="hero-title">University Management System</h1>
          <p className="hero-subtitle">
            Manage students, courses, results, and academic operations in one place.
          </p>
          <div className="hero-buttons">
            <Button as={Link} to="/courses" variant="light" className="btn-custom">
              📚 Courses
            </Button>
            <Button as={Link} to="/students" variant="outline-light" className="btn-custom">
              👨‍🎓 Students
            </Button>
          </div>
        </Col>
      </Row>

      {/* Quick Links Section */}
      <Row className="quick-links text-center">
        <Col md={4} className="link-card">
          <h3>📊 Dashboard</h3>
          <p>Overview of system activities</p>
          <Button as={Link} to="/dashboard" variant="primary" size="sm">Go</Button>
        </Col>
        <Col md={4} className="link-card">
          <h3>🎯 Enrollments</h3>
          <p>Register students for courses</p>
          <Button as={Link} to="/enrollments" variant="success" size="sm">Go</Button>
        </Col>
        <Col md={4} className="link-card">
          <h3>📑 Results</h3>
          <p>Manage student grades and performance</p>
          <Button as={Link} to="/results" variant="warning" size="sm">Go</Button>
        </Col>
      </Row>

      {/* Footer */}
      <Row className="footer-section">
        <Col className="text-center py-3">
          <p className="footer-text">
            © 2025 • University Management System • All Rights Reserved
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;