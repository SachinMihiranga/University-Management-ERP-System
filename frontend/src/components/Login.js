// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
// import api from '../lib/api';
// import { useAuth } from '../lib/auth';

// const Login = () => {
//   const navigate = useNavigate();
//   const { setAuth } = useAuth();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);
//     try {
//       setLoading(true);
//       const res = await api.post('/api/auth/login', { username, password });
//       const { token, role, username: uname } = res.data;
//       setAuth({ token, role, username: uname });
//       navigate('/dashboard');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Login failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container>
//       <Row className="justify-content-center">
//         <Col md={6} lg={5}>
//           <Card>
//             <Card.Body>
//               <h3 className="mb-4 text-center">Sign In</h3>
//               {error && (
//                 <Alert variant="danger" onClose={() => setError(null)} dismissible>
//                   {error}
//                 </Alert>
//               )}
//               <Form onSubmit={handleSubmit}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Username</Form.Label>
//                   <Form.Control value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" />
//                 </Form.Group>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Password</Form.Label>
//                   <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
//                 </Form.Group>
//                 <Button type="submit" className="w-100" disabled={loading}>
//                   {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Login'}
//                 </Button>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import api from '../lib/api';
import { useAuth } from '../lib/auth';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      setLoading(true);
      const res = await api.post('/api/auth/login', { username, password });
      const { token, role, username: uname } = res.data;
      setAuth({ token, role, username: uname });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modern-login-wrapper">
      {/* Background decorations */}
      <div className="bg-decoration bg-decoration-1"></div>
      <div className="bg-decoration bg-decoration-2"></div>
      
      <Container className="login-container">
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="modern-login-card">
              <Card.Body className="modern-card-body">
                {/* Header */}
                <div className="login-header">
                  <div className="login-icon">
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <h3 className="login-title">Welcome Back</h3>
                  <p className="login-subtitle">Sign in to your account</p>
                </div>

                {/* Error Alert */}
                {error && (
                  <Alert variant="danger" onClose={() => setError(null)} dismissible className="modern-alert">
                    <div className="d-flex align-items-center">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      {error}
                    </div>
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="modern-label">Username</Form.Label>
                    <div className="modern-input-wrapper">
                      <i className="fas fa-user input-icon"></i>
                      <Form.Control
                        className="modern-input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        required
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="modern-label">Password</Form.Label>
                    <div className="modern-input-wrapper">
                      <i className="fas fa-lock input-icon"></i>
                      <Form.Control
                        className="modern-input password-field"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </button>
                    </div>
                  </Form.Group>

                  <Button type="submit" className="modern-submit-btn w-100" disabled={loading}>
                    {loading ? (
                      <>
                        <Spinner as="span" animation="border" size="sm" className="me-2" />
                        Signing in...
                      </>
                    ) : (
                      'Sign In'
                    )}
                  </Button>
                </Form>

                {/* Footer links */}
                <div className="login-footer">
                  <div className="divider">
                    <span>Need help?</span>
                  </div>
                  <div className="footer-links">
                    <button type="button" className="link-btn">Forgot password?</button>
                    <button type="button" className="link-btn">Create account</button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
