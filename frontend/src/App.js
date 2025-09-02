import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Components
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import CourseList from './components/courses/CourseList';
import CourseForm from './components/courses/CourseForm';
import StudentList from './components/students/StudentList';
import StudentForm from './components/students/StudentForm';
import StudentGrades from './components/students/StudentGrades';
import EnrollmentList from './components/enrollments/EnrollmentList';
import EnrollmentForm from './components/enrollments/EnrollmentForm';
import Home from './components/Home';
import Login from './components/Login';
import { AuthProvider } from './lib/auth';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navigation />
          <main className="container mt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/courses" element={<CourseList />} />
              <Route path="/courses/add" element={<CourseForm />} />
              <Route path="/courses/edit/:id" element={<CourseForm />} />
              <Route path="/students" element={<StudentList />} />
              <Route path="/students/add" element={<StudentForm />} />
              <Route path="/students/edit/:id" element={<StudentForm />} />
              <Route path="/students/:studentId/grades" element={<StudentGrades />} />
              <Route path="/enrollments" element={<EnrollmentList />} />
              <Route path="/enrollments/add" element={<EnrollmentForm />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
