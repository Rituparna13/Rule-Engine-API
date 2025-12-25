# Rule Engine Troubleshooting Guide

## "Failed to fetch" Error

If you're seeing "Failed to fetch" errors when adding rules, follow these steps:


### 2. Check CORS Configuration

The backend now supports these origins:
- http://localhost:3000
- http://localhost:3001
- http://localhost:5173
- http://127.0.0.1:3000
- http://127.0.0.1:3001
- http://127.0.0.1:5173

If your frontend runs on a different port, update `RuleEngineApplication.java`:
```java
.allowedOrigins(
    "http://localhost:YOUR_PORT",
    ...
)
```

### 3. Check Browser Console

Open Browser DevTools (F12) and check:

Common error patterns:
- **TypeError: Failed to fetch** = Network/CORS issue
- **HTTP 500** = Backend error (check backend logs)
- **HTTP 404** = Wrong API URL
- **Connection refused** = Backend not running

### 4. Port Conflicts

**Check if port 8081 is already in use:**
```bash
# Linux/Mac
lsof -i :8081

# Windows
netstat -ano | findstr :8081
```

**Kill conflicting process or change backend port in `application.properties`:**
```properties
server.port=8082
