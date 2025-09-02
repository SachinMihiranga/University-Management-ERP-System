package com.ums.backend.repository;

import com.ums.backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    
    // Find student by student ID
    Optional<Student> findByStudentId(String studentId);
    
    // Find student by email
    Optional<Student> findByEmail(String email);
    
    // Find students by major
    List<Student> findByMajor(String major);
    
    // Find students by year level
    List<Student> findByYearLevel(Integer yearLevel);
    
    // Find students by name containing (case-insensitive)
    List<Student> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
            String firstName, String lastName);
    
    // Custom query to find students by department/major and year level
    @Query("SELECT s FROM Student s WHERE s.major = :major AND s.yearLevel = :yearLevel")
    List<Student> findByMajorAndYearLevel(@Param("major") String major, 
                                         @Param("yearLevel") Integer yearLevel);
    
    // Check if student ID exists
    boolean existsByStudentId(String studentId);
    
    // Check if email exists
    boolean existsByEmail(String email);
}
