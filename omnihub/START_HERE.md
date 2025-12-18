# 🚀 Quick Start Guide - OmniHub

## Start Everything in 3 Steps!

### Step 1: Start Backend Services (Docker)
```powershell
cd C:\Users\Arush Gupta\OneDrive\Desktop\h\omnihub
docker-compose up -d
```

### Step 2: Wait 30 seconds for services to start

### Step 3: Check Services
Open these URLs in browser:

- **Eureka Dashboard**: http://localhost:8761
  (Shows all registered services)

- **API Gateway**: http://localhost:8080
  (Main entry point)

---

## Test Authentication API

### Register a User:
```powershell
curl -X POST http://localhost:8080/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"demo@omnihub.com\",\"password\":\"Demo123456\",\"name\":\"Demo User\"}'
```

### Login:
```powershell
curl -X POST http://localhost:8080/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"demo@omnihub.com\",\"password\":\"Demo123456\"}'
```

You'll get back:
- `accessToken` - Use this for authenticated requests
- `refreshToken` - Use this to get new access tokens
- `user` - User information

---

## What's Running?

When you run `docker-compose up -d`, these services start:

1. **PostgreSQL** (Port 5432) - Database
2. **Redis** (Port 6379) - Caching
3. **Kafka** (Port 29092) - Event streaming
4. **Zookeeper** (Port 2181) - Kafka coordination
5. **Eureka** (Port 8761) - Service discovery
6. **Config Server** (Port 8888) - Configuration
7. **API Gateway** (Port 8080) - Entry point
8. **Auth Service** (Port 8081) - Authentication
9. **User Service** (Port 8082) - User management
10. **Repository Service** (Port 8083) - Repositories
11. **Versioning Service** (Port 8084) - Version control
12. **Pull Request Service** (Port 8085) - PRs
13. **Notification Service** (Port 8086) - Notifications
14. **Audit Service** (Port 8087) - Audit logs

---

## Stop Everything

```powershell
docker-compose down
```

---

**That's it! Your complete microservices platform is running! 🎉**
