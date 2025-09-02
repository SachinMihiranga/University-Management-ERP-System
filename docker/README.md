# Docker Configuration - University Management System

This directory contains Docker configuration files for containerizing and deploying the University Management System.

## 🐳 Services Overview

- **MySQL 8.0**: Database server
- **Spring Boot Backend**: REST API server
- **React Frontend**: Web application served by Nginx
- **phpMyAdmin**: Database management interface (optional)

## 📋 Prerequisites

- Docker Desktop installed and running
- Docker Compose v3.8+
- At least 4GB RAM available for Docker

## 🚀 Quick Start

### 1. Build and Start All Services

```bash
# Navigate to docker directory
cd docker

# Build and start all services
docker-compose up -d --build
```

### 2. Access the Application

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8080
- **phpMyAdmin**: http://localhost:8081
- **MySQL**: localhost:3306

### 3. Stop All Services

```bash
docker-compose down
```

## 🔧 Individual Service Commands

### Start Specific Services

```bash
# Start only database
docker-compose up -d mysql

# Start database and backend
docker-compose up -d mysql backend

# Start all services
docker-compose up -d
```

### View Logs

```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### Rebuild Services

```bash
# Rebuild specific service
docker-compose build backend

# Rebuild and restart specific service
docker-compose up -d --build backend
```

## 🗄️ Database Configuration

### MySQL Credentials
- **Host**: localhost (or mysql container name)
- **Port**: 3306
- **Database**: ums_db
- **Username**: ums_user
- **Password**: ums_password
- **Root Password**: root

### Database Initialization
The database will be automatically created with the specified credentials. Sample data will be loaded by the Spring Boot application on first startup.

## 🌐 Service Ports

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 80 | React web application |
| Backend | 8080 | Spring Boot API |
| MySQL | 3306 | Database server |
| phpMyAdmin | 8081 | Database management |

## 🔍 Health Checks

### Backend Health Check
```bash
curl http://localhost:8080/actuator/health
```

### Frontend Health Check
```bash
curl http://localhost/health
```

### MySQL Health Check
```bash
docker exec ums-mysql mysqladmin ping -h localhost
```

## 🛠️ Development Workflow

### 1. Development Mode
```bash
# Start only database for development
docker-compose up -d mysql

# Run backend locally with Maven
cd backend
mvn spring-boot:run

# Run frontend locally with npm
cd frontend
npm start
```

### 2. Production Mode
```bash
# Build and start all services
docker-compose up -d --build
```

## 📊 Monitoring and Debugging

### View Running Containers
```bash
docker-compose ps
```

### Container Resource Usage
```bash
docker stats
```

### Access Container Shell
```bash
# Backend container
docker exec -it ums-backend /bin/sh

# MySQL container
docker exec -it ums-mysql mysql -u ums_user -p

# Frontend container
docker exec -it ums-frontend /bin/sh
```

## 🔒 Security Considerations

### Environment Variables
Create a `.env` file for production:
```env
MYSQL_ROOT_PASSWORD=your_secure_password
MYSQL_USER=your_username
MYSQL_PASSWORD=your_secure_password
```

### Network Security
- Services communicate through internal Docker network
- Only necessary ports are exposed to host
- Database is not directly accessible from outside

## 🚀 Production Deployment

### 1. Build Production Images
```bash
docker-compose -f docker-compose.prod.yml build
```

### 2. Deploy with Environment Variables
```bash
export MYSQL_ROOT_PASSWORD=your_secure_password
export MYSQL_USER=your_username
export MYSQL_PASSWORD=your_secure_password
docker-compose -f docker-compose.prod.yml up -d
```

### 3. Scale Services (if needed)
```bash
docker-compose up -d --scale backend=3
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using the port
   netstat -tulpn | grep :80
   
   # Kill the process or change port in docker-compose.yml
   ```

2. **Database Connection Issues**
   ```bash
   # Check MySQL container status
   docker-compose ps mysql
   
   # Check MySQL logs
   docker-compose logs mysql
   
   # Restart MySQL
   docker-compose restart mysql
   ```

3. **Build Failures**
   ```bash
   # Clean Docker cache
   docker system prune -a
   
   # Rebuild without cache
   docker-compose build --no-cache
   ```

4. **Memory Issues**
   - Increase Docker memory limit in Docker Desktop
   - Check container resource usage: `docker stats`

### Log Analysis
```bash
# View real-time logs
docker-compose logs -f

# Search logs for errors
docker-compose logs | grep -i error

# Export logs to file
docker-compose logs > logs.txt
```

## 📝 Customization

### Modify Ports
Edit `docker-compose.yml` and change the port mappings:
```yaml
ports:
  - "8080:8080"  # Change 8080 to your preferred port
```

### Add New Services
Add new services to `docker-compose.yml`:
```yaml
services:
  newservice:
    image: your-image
    ports:
      - "9000:9000"
    networks:
      - ums-network
```

### Environment Variables
Add environment variables to services:
```yaml
environment:
  - CUSTOM_VAR=value
  - ANOTHER_VAR=value
```

## 🔄 Updates and Maintenance

### Update Images
```bash
# Pull latest images
docker-compose pull

# Restart services with new images
docker-compose up -d
```

### Backup Database
```bash
# Create backup
docker exec ums-mysql mysqldump -u ums_user -p ums_db > backup.sql

# Restore backup
docker exec -i ums-mysql mysql -u ums_user -p ums_db < backup.sql
```

### Clean Up
```bash
# Remove stopped containers and unused images
docker system prune

# Remove all data (WARNING: This will delete all data)
docker-compose down -v
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [MySQL Docker Image](https://hub.docker.com/_/mysql)
- [Nginx Docker Image](https://hub.docker.com/_/nginx)
