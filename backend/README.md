# University Management System - Backend

This is the Spring Boot backend application for the University Course Management System.

## 🚀 Features

- **Course Management**: CRUD operations for courses
- **Student Management**: CRUD operations for students
- **RESTful API**: Modern REST endpoints with proper HTTP status codes
- **Data Validation**: Input validation using Bean Validation
- **Database Integration**: MySQL with Spring Data JPA
- **Sample Data**: Automatic loading of sample courses and students

## 🏗️ Architecture

- **Controller Layer**: REST controllers handling HTTP requests
- **Service Layer**: Business logic and validation
- **Repository Layer**: Data access using Spring Data JPA
- **Entity Layer**: JPA entities with validation annotations

## 📋 Prerequisites

- JDK 17 or higher
- Maven 3.6+
- MySQL 8.0+ (or Docker)

## 🔧 Setup Instructions

### 1. Database Setup

#### Option A: Using Docker (Recommended)
```bash
docker run -d -p 3306:3306 --name mysql-ums \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=ums_db \
  mysql:8.0
```

#### Option B: Local MySQL Installation
1. Install MySQL 8.0+
2. Create database: `CREATE DATABASE ums_db;`
3. Update `application.yml` with your credentials

### 2. Build and Run

```bash
# Navigate to backend directory
cd backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## 📚 API Endpoints

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/{id}` - Get course by ID
- `GET /api/courses/code/{code}` - Get course by code
- `GET /api/courses/department/{department}` - Get courses by department
- `GET /api/courses/search?title={title}` - Search courses by title
- `POST /api/courses` - Create new course
- `PUT /api/courses/{id}` - Update course
- `DELETE /api/courses/{id}` - Delete course

### Students
- `GET /api/students` - Get all students
- `GET /api/students/{id}` - Get student by ID
- `GET /api/students/studentId/{studentId}` - Get student by student ID
- `GET /api/students/email/{email}` - Get student by email
- `GET /api/students/major/{major}` - Get students by major
- `GET /api/students/year/{yearLevel}` - Get students by year level
- `GET /api/students/search?name={name}` - Search students by name
- `POST /api/students` - Create new student
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

## 🗄️ Database Schema

### Courses Table
- `id` (Primary Key)
- `code` (Unique, Not Null)
- `title` (Not Null)
- `description`
- `credits`
- `department`

### Students Table
- `id` (Primary Key)
- `student_id` (Unique, Not Null)
- `first_name` (Not Null)
- `last_name` (Not Null)
- `email` (Unique)
- `phone`
- `date_of_birth`
- `address`
- `major`
- `year_level`

### Enrollments Table
- `id` (Primary Key)
- `student_id` (Foreign Key)
- `course_id` (Foreign Key)
- `enrollment_date` (Not Null)
- `completion_date`
- `grade`
- `score`
- `status` (ENROLLED, IN_PROGRESS, COMPLETED, DROPPED)

## 🧪 Testing the API

### Using curl
```bash
# Get all courses
curl http://localhost:8080/api/courses

# Get all students
curl http://localhost:8080/api/students

# Create a new course
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -d '{"code":"CS102","title":"Data Structures","description":"Advanced programming concepts","credits":4,"department":"Computer Science"}'
```

### Using Postman
Import the following collection:
- Base URL: `http://localhost:8080`
- Endpoints: See API Endpoints section above

## 🔍 Sample Data

The application automatically loads sample data on startup:
- 5 sample courses (CS101, MATH201, ENG101, PHYS101, BUS101)
- 5 sample students with different majors and year levels

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check database credentials in `application.yml`
   - Verify database `ums_db` exists

2. **Port Already in Use**
   - Change port in `application.yml`
   - Kill process using port 8080

3. **Build Errors**
   - Ensure JDK 17+ is installed
   - Run `mvn clean install`

## 📝 Development

### Adding New Features
1. Create entity class in `entity` package
2. Create repository interface in `repository` package
3. Create service class in `service` package
4. Create controller class in `controller` package
5. Update `DataLoader` if sample data is needed

### Code Style
- Follow Java naming conventions
- Use meaningful variable and method names
- Add proper JavaDoc comments for public methods
- Handle exceptions appropriately

## 🚀 Deployment

### Docker Deployment
```bash
# Build Docker image
docker build -t ums-backend .

# Run container
docker run -p 8080:8080 ums-backend
```

### Cloud Deployment
- **Heroku**: Use Heroku CLI and Git deployment
- **AWS**: Use Elastic Beanstalk or ECS
- **Azure**: Use Azure App Service
- **Google Cloud**: Use App Engine or Cloud Run
