# 🚀 OmniHub - Kaise Chalaye?

## Option 1: Docker Se Chalao (Recommended - Sabse Easy!)

### Step 1: Docker Desktop Install Karo
Agar abhi tak install nahi kiya:
- Download: https://www.docker.com/products/docker-desktop/
- Install karo aur restart karo computer
- Docker Desktop start karo

### Step 2: Services Start Karo
```powershell
cd C:\Users\Arush Gupta\OneDrive\Desktop\h\omnihub
docker-compose up -d
```

### Step 3: Check Karo Services
```powershell
docker-compose ps
```

### Step 4: Access Karo
- **Eureka Dashboard**: http://localhost:8761 (Sab services dikhengi)
- **API Gateway**: http://localhost:8080
- **Auth Service**: http://localhost:8081

---

## Option 2: Manually Chalao (Development Ke Liye)

### Step 1: Infrastructure Start Karo (Docker)
```powershell
docker-compose up -d postgres redis kafka zookeeper
```

### Step 2: Services Ek-Ek Karke Start Karo

**Terminal 1 - Eureka:**
```powershell
cd service-discovery
mvn spring-boot:run
```

**Terminal 2 - Config Server:**
```powershell
cd config-server
mvn spring-boot:run
```

**Terminal 3 - API Gateway:**
```powershell
cd api-gateway
mvn spring-boot:run
```

**Terminal 4 - Auth Service:**
```powershell
cd auth-service
mvn spring-boot:run
```

---

## 🧪 APIs Test Karo

### 1. User Register Karo
```powershell
curl -X POST http://localhost:8080/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"test@example.com\",\"password\":\"Test123456\",\"name\":\"Test User\"}'
```

### 2. Login Karo
```powershell
curl -X POST http://localhost:8080/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"test@example.com\",\"password\":\"Test123456\"}'
```

Response me aapko **accessToken** aur **refreshToken** milega.

---

## 📱 Frontend Nahi Hai Abhi

**Current Status:**
- ✅ Backend APIs ready hain
- ✅ Authentication working hai
- ❌ UI/Frontend nahi hai

**Options:**

### Option A: Postman/Insomnia Use Karo
APIs test karne ke liye Postman ya Insomnia install karo:
- Postman: https://www.postman.com/downloads/
- Insomnia: https://insomnia.rest/download

### Option B: Frontend Banao
Main React/Next.js frontend bana sakta hoon:
- Login page
- Dashboard
- Repository management UI
- Commit history viewer

**Kya aap chahte ho main frontend bhi bana doon?**

---

## 🎯 Available APIs

### Authentication (Port 8080)
- `POST /api/auth/register` - New user registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout

### Future APIs (Services ready, endpoints coming)
- User Management
- Organization Management
- Repository Management
- Versioning (Branches, Commits)
- Pull Requests
- Notifications

---

## 🔍 Service URLs

| Service | Port | URL |
|---------|------|-----|
| Eureka Dashboard | 8761 | http://localhost:8761 |
| API Gateway | 8080 | http://localhost:8080 |
| Auth Service | 8081 | http://localhost:8081 |
| User Service | 8082 | http://localhost:8082 |
| Repository Service | 8083 | http://localhost:8083 |
| Versioning Service | 8084 | http://localhost:8084 |
| Pull Request Service | 8085 | http://localhost:8085 |
| Notification Service | 8086 | http://localhost:8086 |
| Audit Service | 8087 | http://localhost:8087 |

---

## 💡 Next Steps

1. **Docker install karo** (agar nahi hai)
2. **`docker-compose up -d` run karo**
3. **Eureka dashboard dekho**: http://localhost:8761
4. **APIs test karo** Postman se

**Ya batao:**
- Frontend chahiye? (React/Next.js)
- Koi specific feature add karna hai?
- Docker me koi issue aa raha hai?

---

**Abhi backend ready hai, frontend banane ke liye batao! 🚀**
