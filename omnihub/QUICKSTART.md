# OmniHub - Quick Setup Guide

## ✅ What's Built (Completed Services)

### Infrastructure (3 Services)
1. **Service Discovery (Eureka)** - Port 8761
2. **Config Server** - Port 8888
3. **API Gateway** - Port 8080 (with JWT validation)

### Business Services (2 Services)
4. **Auth Service** - Port 8081 (Complete with JWT, BCrypt, Kafka)
5. **User Service** - Port 8082 (In Progress - Entities created)

---

## 📦 Installation Requirements

### ✅ Already Installed
- Java 17 ✅
- Node.js 24.11.1 ✅

### ❌ Need to Install
- **Maven** - https://maven.apache.org/download.cgi
- **Docker Desktop** - https://www.docker.com/products/docker-desktop/

---

## 🚀 Quick Start (After Maven & Docker Installation)

```powershell
# 1. Navigate to project
cd C:\Users\Arush Gupta\OneDrive\Desktop\h\omnihub

# 2. Build all services
mvn clean package -DskipTests

# 3. Start everything
docker-compose up -d

# 4. Check status
docker-compose ps

# 5. View logs
docker-compose logs -f auth-service
```

---

## 🧪 Test Authentication

```powershell
# Register
curl -X POST http://localhost:8080/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"test@example.com\",\"password\":\"Test123456\",\"name\":\"Test User\"}'

# Login
curl -X POST http://localhost:8080/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"test@example.com\",\"password\":\"Test123456\"}'
```

---

## 📊 Service URLs

- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8080
- **Auth Service**: http://localhost:8081
- **User Service**: http://localhost:8082

---

## 🔧 Development Mode (Without Docker)

```powershell
# Start infrastructure only
docker-compose up -d postgres redis kafka zookeeper

# Then run each service separately:
cd service-discovery && mvn spring-boot:run
cd config-server && mvn spring-boot:run
cd api-gateway && mvn spring-boot:run
cd auth-service && mvn spring-boot:run
```

---

## 📝 Project Status

**Phase 1**: ✅ Complete (Infrastructure + Auth)
**Phase 2**: 🚧 In Progress (User Service)
**Phase 3-7**: ⏳ Pending

Total Services Planned: 10
Services Completed: 4
Services In Progress: 1

---

## 💡 Next Steps

1. Install Maven and Docker
2. Build and run the project
3. Test authentication endpoints
4. Continue building remaining services

---

**Built with Java 17 + Spring Boot 3.2.1**
