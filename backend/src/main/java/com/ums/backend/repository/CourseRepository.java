package com.ums.backend.repository;

import com.ums.backend.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    
    // Find course by code
    Optional<Course> findByCode(String code);
    
    // Find courses by department
    List<Course> findByDepartment(String department);
    
    // Find courses by title containing (case-insensitive)
    List<Course> findByTitleContainingIgnoreCase(String title);
    
    // Find courses by credits
    List<Course> findByCredits(Integer credits);
    
    // Custom query to find courses with specific criteria
    @Query("SELECT c FROM Course c WHERE c.department = :department AND c.credits >= :minCredits")
    List<Course> findByDepartmentAndMinCredits(@Param("department") String department, 
                                              @Param("minCredits") Integer minCredits);
    
    // Check if course code exists
    boolean existsByCode(String code);
}
