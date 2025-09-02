package com.ums.backend.config;

import com.ums.backend.entity.Course;
import com.ums.backend.entity.Student;
import com.ums.backend.entity.Enrollment;
import com.ums.backend.repository.CourseRepository;
import com.ums.backend.repository.StudentRepository;
import com.ums.backend.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import com.ums.backend.entity.User;
import com.ums.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private EnrollmentRepository enrollmentRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Load sample courses if none exist
        if (courseRepository.count() == 0) {
            loadSampleCourses();
        }

        // Load sample students if none exist
        if (studentRepository.count() == 0) {
            loadSampleStudents();
        }

        // Load sample enrollments if none exist
        if (enrollmentRepository.count() == 0) {
            loadSampleEnrollments();
        }

        // Load sample users if none exist
        if (userRepository.count() == 0) {
            loadSampleUsers();
        }
    }

    private void loadSampleCourses() {
        // Course course1 = new Course("CSCI 44092 ", "Enterprise Application
        // Development",
        // "Basic concepts of computer science and programming", 3, "Computer Science");
        // Course course2 = new Course("MATH201", "Calculus I",
        // "Introduction to differential calculus", 4, "Mathematics");
        // Course course3 = new Course("ENG101", "English Composition",
        // "Fundamentals of academic writing", 3, "English");
        // Course course4 = new Course("PHYS101", "Physics I",
        // "Mechanics and thermodynamics", 4, "Physics");
        // Course course5 = new Course("BUS101", "Introduction to Business",
        // "Overview of business concepts and practices", 3, "Business");
        Course course1 = new Course("CSCI 44092", "Enterprise Application Development",
                "Comprehensive study of enterprise-level application design and development concepts",
                3, "Computer Science");

        Course course2 = new Course("DSCI 44012", "Python for Data Science",
                "Introduction to Python programming for data analysis, visualization, and machine learning",
                3, "Data Science");

        Course course3 = new Course("DSCI 44042", "NoSQL Databases",
                "Study of non-relational databases including MongoDB, Cassandra, and their applications",
                3, "Data Science");

        Course course4 = new Course("CSCI 11032", "Structured Programming",
                "Fundamentals of structured programming using control structures, functions, and arrays",
                3, "Computer Science");

        Course course5 = new Course("CSCI 21013", "Statistical Inference",
                "Introduction to probability distributions, hypothesis testing, and estimation methods",
                3, "Computer Science");

        courseRepository.save(course1);
        courseRepository.save(course2);
        courseRepository.save(course3);
        courseRepository.save(course4);
        courseRepository.save(course5);

        System.out.println("Sample courses loaded successfully!");
    }

    private void loadSampleStudents() {
        Student student1 = new Student("STU001", "Sachin", "Mihiranga", "sachi.mihiran@university.edu");
        student1.setPhone("077-4103032");
        student1.setDateOfBirth(LocalDate.of(2000, 5, 15));
        student1.setAddress("Mount Lavinia, Sri Lanka");
        student1.setMajor("Computer Science");
        student1.setYearLevel(2);

        Student student2 = new Student("STU002", "Imashi", "Anjana", "mashi.anju@university.edu");
        student2.setPhone("072-2240137");
        student2.setDateOfBirth(LocalDate.of(1999, 8, 22));
        student2.setAddress("Matara, Sri Lanka");
        student2.setMajor("Software Engineering");
        student2.setYearLevel(3);

        Student student3 = new Student("STU003", "Nawan", "Perera", "naw.perera@university.edu");
        student3.setPhone("076-7841061");
        student3.setDateOfBirth(LocalDate.of(2001, 3, 10));
        student3.setAddress("Colombo, Sri Lanka");
        student3.setMajor("Physics");
        student3.setYearLevel(1);

        Student student4 = new Student("STU004", "Sarah", "Fernandos", "sarah.fer@university.edu");
        student4.setPhone("077-7234044");
        student4.setDateOfBirth(LocalDate.of(2000, 11, 5));
        student4.setAddress("Negombo, Sri Lanka");
        student4.setMajor("Business");
        student4.setYearLevel(2);

        Student student5 = new Student("STU005", "Dasun", "Madushan", "dasun.madu@university.edu");
        student5.setPhone("071-2547614");
        student5.setDateOfBirth(LocalDate.of(1998, 7, 18));
        student5.setAddress("Kelaniya, Sri Lanka");
        student5.setMajor("Data Analysis");
        student5.setYearLevel(4);

        studentRepository.save(student1);
        studentRepository.save(student2);
        studentRepository.save(student3);
        studentRepository.save(student4);
        studentRepository.save(student5);

        System.out.println("Sample students loaded successfully!");
    }

    private void loadSampleEnrollments() {
        // Get existing students and courses
        Student student1 = studentRepository.findByStudentId("STU001").orElse(null);
        Student student2 = studentRepository.findByStudentId("STU002").orElse(null);
        Student student3 = studentRepository.findByStudentId("STU003").orElse(null);

        Course course1 = courseRepository.findByCode("CSCI 44092").orElse(null);
        Course course2 = courseRepository.findByCode("DSCI 44012").orElse(null);
        Course course3 = courseRepository.findByCode("CSCI 21013").orElse(null);

        if (student1 != null && course1 != null) {
            Enrollment enrollment1 = new Enrollment();
            enrollment1.setStudent(student1);
            enrollment1.setCourse(course1);
            enrollment1.setEnrollmentDate(LocalDate.now().minusDays(30));
            enrollment1.setStatus(Enrollment.EnrollmentStatus.IN_PROGRESS);
            enrollment1.setScore(85.5);
            enrollment1.setGrade("B+");
            enrollmentRepository.save(enrollment1);
        }

        if (student2 != null && course2 != null) {
            Enrollment enrollment2 = new Enrollment();
            enrollment2.setStudent(student2);
            enrollment2.setCourse(course2);
            enrollment2.setEnrollmentDate(LocalDate.now().minusDays(45));
            enrollment2.setStatus(Enrollment.EnrollmentStatus.COMPLETED);
            enrollment2.setScore(92.0);
            enrollment2.setGrade("A");
            enrollment2.setCompletionDate(LocalDate.now().minusDays(10));
            enrollmentRepository.save(enrollment2);
        }

        if (student3 != null && course3 != null) {
            Enrollment enrollment3 = new Enrollment();
            enrollment3.setStudent(student3);
            enrollment3.setCourse(course3);
            enrollment3.setEnrollmentDate(LocalDate.now().minusDays(20));
            enrollment3.setStatus(Enrollment.EnrollmentStatus.ENROLLED);
            enrollmentRepository.save(enrollment3);
        }

        System.out.println("Sample enrollments loaded successfully!");
    }

    private void loadSampleUsers() {
        User admin = new User();
        admin.setUsername("admin");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRole("ADMIN");

        User lecturer = new User();
        lecturer.setUsername("lecturer");
        lecturer.setPassword(passwordEncoder.encode("lec123"));
        lecturer.setRole("LECTURER");

        User student = new User();
        student.setUsername("student");
        student.setPassword(passwordEncoder.encode("std123"));
        student.setRole("STUDENT");

        userRepository.save(admin);
        userRepository.save(lecturer);
        userRepository.save(student);

        System.out.println("Sample users loaded successfully!");
    }
}
