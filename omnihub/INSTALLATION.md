# OmniHub - Installation Requirements

## ✅ What You Already Have

- ✅ **Java 17** (OpenJDK 17.0.17) - INSTALLED
- ✅ **Node.js** (v24.11.1) - INSTALLED

## ❌ What You Need to Install

### 1. Apache Maven (Required)
Maven is needed to build the Java microservices.

**Download & Install:**
1. Go to: https://maven.apache.org/download.cgi
2. Download: `apache-maven-3.9.6-bin.zip` (Binary zip archive)
3. Extract to: `C:\Program Files\Apache\maven`
4. Add to PATH:
   - Open System Environment Variables
   - Add to PATH: `C:\Program Files\Apache\maven\bin`
5. Verify: Open new PowerShell and run `mvn -version`

**Quick Install with Chocolatey (if you have it):**
```powershell
choco install maven
```

---

### 2. Docker Desktop (Required)
Docker is needed to run PostgreSQL, Redis, Kafka, and all microservices.

**Download & Install:**
1. Go to: https://www.docker.com/products/docker-desktop/
2. Download Docker Desktop for Windows
3. Install and restart your computer
4. Start Docker Desktop
5. Verify: Open PowerShell and run `docker --version`

**Important:** Docker Desktop includes both `docker` and `docker-compose` commands.

---

## 🚀 Quick Start After Installation

Once Maven and Docker are installed:

### Option 1: Run with Docker (Recommended - Easiest)

```powershell
# Navigate to project
cd C:\Users\Arush Gupta\OneDrive\Desktop\h\omnihub

# Build all services
mvn clean package -DskipTests

# Start everything with Docker
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Option 2: Run Services Locally (For Development)

**Step 1: Start Infrastructure (Docker)**
```powershell
docker-compose up -d postgres redis zookeeper kafka
```

**Step 2: Start Services (Separate terminals)**

Terminal 1 - Eureka:
```powershell
cd service-discovery
mvn spring-boot:run
```

Terminal 2 - Config Server:
```powershell
cd config-server
mvn spring-boot:run
```

Terminal 3 - API Gateway:
```powershell
cd api-gateway
mvn spring-boot:run
```

Terminal 4 - Auth Service:
```powershell
cd auth-service
mvn spring-boot:run
```

---

## 📋 Installation Checklist

- [ ] Install Apache Maven
- [ ] Add Maven to PATH
- [ ] Verify Maven: `mvn -version`
- [ ] Install Docker Desktop
- [ ] Start Docker Desktop
- [ ] Verify Docker: `docker --version`
- [ ] Verify Docker Compose: `docker-compose --version`

---

## 🔍 Verify Installation

After installing Maven and Docker, run these commands:

```powershell
# Check Java
java -version
# Expected: openjdk version "17.0.17"

# Check Maven
mvn -version
# Expected: Apache Maven 3.9.x

# Check Docker
docker --version
# Expected: Docker version 24.x or higher

# Check Docker Compose
docker-compose --version
# Expected: Docker Compose version 2.x or higher

# Check Node (already installed)
node --version
# Expected: v24.11.1 ✅
```

---

## 🎯 Next Steps After Installation

1. **Install Maven and Docker** (see above)
2. **Build the project:**
   ```powershell
   cd C:\Users\Arush Gupta\OneDrive\Desktop\h\omnihub
   mvn clean install -DskipTests
   ```

3. **Start all services:**
   ```powershell
   docker-compose up -d
   ```

4. **Access services:**
   - Eureka Dashboard: http://localhost:8761
   - API Gateway: http://localhost:8080
   - Auth Service: http://localhost:8081

5. **Test authentication:**
   ```powershell
   # Register user
   curl -X POST http://localhost:8080/api/auth/register `
     -H "Content-Type: application/json" `
     -d '{\"email\":\"test@example.com\",\"password\":\"Test123456\",\"name\":\"Test User\"}'
   ```

---

## 💡 Alternative: Simplified Setup (No Docker)

If you don't want to install Docker, I can create a simplified version that:
- Uses H2 in-memory database (instead of PostgreSQL)
- Uses embedded Kafka (instead of Docker Kafka)
- Runs everything as standalone Spring Boot apps

Let me know if you prefer this approach!

---

## ❓ Need Help?

If you encounter any issues during installation, let me know and I'll help you troubleshoot!
