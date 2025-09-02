package com.ums.backend.repository;

import com.ums.backend.entity.Enrollment;
import com.ums.backend.entity.Student;
import com.ums.backend.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    
    // Find enrollments by student
    List<Enrollment> findByStudent(Student student);
    
    // Find enrollments by course
    List<Enrollment> findByCourse(Course course);
    
    // Find enrollment by student and course
    Optional<Enrollment> findByStudentAndCourse(Student student, Course course);
    
    // Find enrollments by status
    List<Enrollment> findByStatus(Enrollment.EnrollmentStatus status);
    
    // Find enrollments by student and status
    List<Enrollment> findByStudentAndStatus(Student student, Enrollment.EnrollmentStatus status);
    
    // Custom query to find enrollments with grades
    @Query("SELECT e FROM Enrollment e WHERE e.grade IS NOT NULL AND e.student = :student")
    List<Enrollment> findCompletedEnrollmentsByStudent(@Param("student") Student student);
    
    // Custom query to find enrollments by department
    @Query("SELECT e FROM Enrollment e WHERE e.course.department = :department")
    List<Enrollment> findByDepartment(@Param("department") String department);
    
    // Check if student is enrolled in course
    boolean existsByStudentAndCourse(Student student, Course course);
}
