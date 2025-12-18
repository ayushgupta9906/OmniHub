# OmniHub - Production SaaS Platform

A Git-like version control system for SQL databases, built with Java microservices architecture.

## 🚀 Overview

OmniHub enables teams to manage databases in a structured, collaborative way:
- **Databases as Repositories** - Organize databases like Git repositories
- **Branching** - Create independent database timelines
- **Commits** - Version control for schema and data changes
- **Diffs** - View differences between database versions
- **Pull Requests** - Review and merge database changes
- **Audit Logs** - Complete history and rollback capabilities

## 🏗️ Architecture

OmniHub follows a microservices architecture with the following services:

### Infrastructure Services
- **Service Discovery (Eureka)** - Service registration and discovery (Port: 8761)
- **Config Server** - Centralized configuration management (Port: 8888)
- **API Gateway** - Single entry point with JWT validation and rate limiting (Port: 8080)

### Business Services
- **Auth Service** - Authentication and JWT token management (Port: 8081)
- **User Service** - User and organization management (Port: 8082)
- **Repository Service** - Database repository management (Port: 8083)
- **Versioning Service** - Branches, commits, and diffs (Port: 8084)
- **Pull Request Service** - PR workflow and reviews (Port: 8085)
- **Notification Service** - Real-time notifications (Port: 8086)
- **Audit Service** - Activity logs and audit trail (Port: 8087)

### Infrastructure Components
- **PostgreSQL** - Primary database (Port: 5432)
- **Redis** - Caching and rate limiting (Port: 6379)
- **Apache Kafka** - Event streaming (Port: 29092)
- **Zookeeper** - Kafka coordination (Port: 2181)

## 🛠️ Tech Stack

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2.1** - Application framework
- **Spring Cloud 2023.0.0** - Microservices framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database access
- **PostgreSQL** - Relational database
- **Apache Kafka** - Event streaming
- **Redis** - Caching
- **JWT** - Token-based authentication
- **BCrypt** - Password hashing

### Frontend (Planned)
- React/Next.js with TypeScript
- Tailwind CSS
- Axios

## 📦 Project Structure

```
omnihub/
├── parent/                      # Parent POM
├── service-discovery/           # Eureka Server
├── config-server/               # Config Server
├── api-gateway/                 # API Gateway
├── auth-service/                # Authentication Service
├── user-service/                # User & Organization Service
├── repository-service/          # Repository Service
├── versioning-service/          # Versioning Service
├── pullrequest-service/         # Pull Request Service
├── notification-service/        # Notification Service
├── audit-service/               # Audit Service
├── frontend/                    # React Frontend
├── docker-compose.yml           # Docker Compose configuration
└── init-databases.sql           # Database initialization
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.9+
- Docker and Docker Compose
- PostgreSQL 16
- Redis 7
- Apache Kafka 3.6

### Running with Docker Compose

1. **Clone the repository**
   ```bash
   cd omnihub
   ```

2. **Build all services**
   ```bash
   mvn clean package -DskipTests
   ```

3. **Start all services**
   ```bash
   docker-compose up -d
   ```

4. **Check service health**
   ```bash
   # Eureka Dashboard
   http://localhost:8761

   # API Gateway Health
   curl http://localhost:8080/actuator/health

   # Auth Service Health
   curl http://localhost:8081/actuator/health
   ```

### Running Locally (Development)

1. **Start infrastructure services**
   ```bash
   docker-compose up -d postgres redis zookeeper kafka
   ```

2. **Start Eureka Server**
   ```bash
   cd service-discovery
   mvn spring-boot:run
   ```

3. **Start Config Server**
   ```bash
   cd config-server
   mvn spring-boot:run
   ```

4. **Start API Gateway**
   ```bash
   cd api-gateway
   mvn spring-boot:run
   ```

5. **Start Auth Service**
   ```bash
   cd auth-service
   mvn spring-boot:run
   ```

## 🔐 API Documentation

### Authentication Endpoints

#### Register User
```bash
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "name": "John Doe"
}
```

#### Login
```bash
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

Response:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 900,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### Refresh Token
```bash
POST http://localhost:8080/api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### Logout
```bash
POST http://localhost:8080/api/auth/logout
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

## 🔧 Configuration

### Environment Variables

Key configuration properties (set in Config Server or environment):

- `JWT_SECRET` - Secret key for JWT signing (minimum 256 bits)
- `SPRING_DATASOURCE_URL` - PostgreSQL connection URL
- `SPRING_DATASOURCE_USERNAME` - Database username
- `SPRING_DATASOURCE_PASSWORD` - Database password
- `SPRING_KAFKA_BOOTSTRAP_SERVERS` - Kafka broker addresses
- `SPRING_REDIS_HOST` - Redis host
- `SPRING_REDIS_PORT` - Redis port

## 📊 Monitoring

### Actuator Endpoints

All services expose Spring Boot Actuator endpoints:

- `/actuator/health` - Health check
- `/actuator/info` - Service information
- `/actuator/metrics` - Metrics

### Eureka Dashboard

Access the Eureka dashboard to view all registered services:
```
http://localhost:8761
```

## 🧪 Testing

### Run Unit Tests
```bash
mvn test
```

### Run Integration Tests
```bash
mvn verify
```

## 📝 Development Status

### ✅ Completed
- [x] Project foundation and structure
- [x] Parent POM with dependency management
- [x] Docker Compose configuration
- [x] Service Discovery (Eureka)
- [x] Config Server
- [x] API Gateway with JWT validation
- [x] Authentication Service with JWT and BCrypt
- [x] Kafka event infrastructure
- [x] Redis integration

### 🚧 In Progress
- [ ] User & Organization Service
- [ ] Repository Service
- [ ] Versioning Service
- [ ] Pull Request Service
- [ ] Notification Service
- [ ] Audit Service
- [ ] Frontend Application

## 🤝 Contributing

This is a production-ready platform designed for enterprise use. Contributions should follow:
- SOLID principles
- Clean architecture
- Comprehensive testing
- Proper documentation

## 📄 License

[Add your license here]

## 🙋 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using Java 17 and Spring Boot**
