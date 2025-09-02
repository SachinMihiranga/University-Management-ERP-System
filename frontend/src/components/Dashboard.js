import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css'; // Import new CSS file

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    coursesByDepartment: [],
    recentCourses: [],
    recentStudents: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [coursesRes, studentsRes] = await Promise.all([
          axios.get('/api/courses'),
          axios.get('/api/students')
        ]);

        const courses = coursesRes.data;
        const students = studentsRes.data;

        const deptStats = {};
        courses.forEach(course => {
          deptStats[course.department] = (deptStats[course.department] || 0) + 1;
        });

        const coursesByDepartment = Object.entries(deptStats).map(([dept, count]) => ({
          department: dept,
          count
        }));

        setStats({
          totalCourses: courses.length,
          totalStudents: students.length,
          coursesByDepartment,
          recentCourses: courses.slice(-5),
          recentStudents: students.slice(-5)
        });

        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loader"></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">📊 University Dashboard</h2>

      {/* Top Stats */}
      <div className="stats-grid">
        <div className="stats-card">
          <h3>{stats.totalCourses}</h3>
          <p>Total Courses</p>
        </div>
        <div className="stats-card">
          <h3>{stats.totalStudents}</h3>
          <p>Total Students</p>
        </div>
      </div>

      {/* Courses by Department */}
      <div className="dashboard-section">
        <h3>🏫 Courses by Department</h3>
        <div className="department-grid">
          {stats.coursesByDepartment.map((dept, index) => (
            <div key={index} className="dept-card">
              <h4>{dept.department}</h4>
              <span className="badge">{dept.count} Courses</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Courses */}
      <div className="dashboard-section">
        <h3>📚 Recent Courses</h3>
        <div className="list-grid">
          {stats.recentCourses.map(course => (
            <div key={course.id} className="list-card">
              <div className="list-main">
                <span className="badge secondary">{course.code}</span>
                <h4>{course.title}</h4>
              </div>
              <p>{course.credits} Credits</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Students */}
      <div className="dashboard-section">
        <h3>👨‍🎓 Recent Students</h3>
        <div className="list-grid">
          {stats.recentStudents.map(student => (
            <div key={student.id} className="list-card">
              <div className="list-main">
                <span className="badge info">{student.studentId}</span>
                <h4>{student.firstName} {student.lastName}</h4>
              </div>
              <p>{student.major} • Year {student.yearLevel}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;