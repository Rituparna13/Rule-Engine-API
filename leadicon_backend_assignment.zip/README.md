# Spring Boot Rule Engine API

A dynamic rule engine API built with Spring Boot that evaluates transactions against configurable rules using Spring Expression Language (SpEL). Features a luxury-themed Next.js dashboard with Framer Motion animations.

## Features

- **Dynamic Rule Evaluation**: Create and manage rules using Spring Expression Language (SpEL)
- **RESTful API**: Three endpoints for rule management and transaction evaluation
- **In-Memory Storage**: Fast, lightweight rule storage without database overhead
- **Luxury UI**: Modern dashboard with gold, black, and purple color scheme
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Type-Safe**: Full TypeScript support on the frontend

## Tech Stack

### Backend
- Spring Boot 3.2.0
- Java 17
- Spring Expression Language (SpEL)
- Maven

### Frontend
- Next.js 15
- React 19
- TypeScript
- Framer Motion
- Tailwind CSS v4
- shadcn/ui components

## API Endpoints

### 1. POST /api/rules
Add new rules to the engine.

**Request Body:**
```json
[
  {
    "name": "High Value Credit",
    "condition": "amount > 1000 && type == 'credit'",
    "description": "Matches credit transactions over $1000"
  }
]
```

### 2. GET /api/rules
Retrieve all active rules.

**Response:**
```json
{
  "count": 2,
  "rules": [...]
}
```

### 3. POST /api/evaluate
Evaluate transactions against all active rules.

**Request Body:**
```json
{
  "transactions": [
    { "id": 1, "amount": 2500, "type": "credit", "category": "electronics" },
    { "id": 2, "amount": 120, "type": "debit", "category": "grocery" }
  ]
}
```

**Response:**
```json
{
  "matchedTransactions": [...],
  "ruleMatches": {
    "High Value Credit": [...]
  },
  "totalEvaluated": 2,
  "totalMatched": 1
}
```

## Installation & Setup

🛠️ Project Setup Guide

Rule Engine – Spring Boot Backend & Next.js Frontend

📌 Prerequisites

Make sure the following are installed on your system:

Backend

1. Java JDK 17 or later

2. Maven 3.8+

3. IDE (IntelliJ IDEA / VS Code)

Frontend

1. Node.js 18+

2. pnpm (recommended)

npm install -g pnpm

🚀 Backend Setup (Spring Boot)
📂 Location
/backend

1️⃣ Navigate to backend directory
cd backend

2️⃣ Build the project
mvn clean install

3️⃣ Run the Spring Boot application
mvn spring-boot:run


OR (from IDE):

Open RuleEngineApplication.java

Click Run

4️⃣ Backend will start at
http://localhost:8081

📡 Backend API Endpoints
| Method | Endpoint        | Description                              |
|--------|-----------------|------------------------------------------|
| POST   | /api/rules      | Add dynamic rules                        |
| GET    | /api/rules      | Fetch active rules                       |
| POST   | /api/evaluate   | Evaluate transactions against rules     |


🎨 Frontend Setup (Next.js + Tailwind v4)
📂 Location
/
(root directory)

1️⃣ Navigate to frontend root
cd spring-boot-rule-engine

2️⃣ Install dependencies
pnpm install


If prompted:

pnpm approve-builds


Approve sharp when asked.

3️⃣ Start the development server
pnpm dev

4️⃣ Open the application
http://localhost:3000


If port 3000 is busy, Next.js will automatically use 3001.

📸 Local Execution
Backend 

The screenshot below shows the Spring Boot Rule Engine API running locally on port 8081.

![alt text](image-1.png)

Frontend 

The screenshot below shows the Next.js dashboard running locally and connected to the backend.

![alt text](image-2.png)

🧹 Common Fixes (Windows / PowerShell)
❗ Port already in use
taskkill /F /IM node.exe

❗ Next.js lock issue
Remove-Item -Recurse -Force .next
pnpm dev

🎯 Project Features
Backend

1. Spring Boot REST API

2. Dynamic rule evaluation using SpEL

3. In-memory rule storage

4. Clean layered architecture

5. Proper validation & error handling

Frontend

1. Next.js 16 (App Router)

2. Tailwind CSS v4 (OKLCH theme)

3. Luxury dark UI (Gold & Purple)

4. Glow & hover animations

5. Reusable UI components

6. Responsive dashboard

📸 Result

🟡 Gold action buttons

🟣 Purple highlights

✨ Hover glow effects

⚡ Smooth transitions

🧠 Clean architecture

✅ Recommended Run Order

Start Backend (localhost:8080)

Start Frontend (localhost:3000)

Use UI to:

Add rules

Evaluate transactions

View results

## Sample Rules & Transactions

### Sample Rules
```javascript
[
  {
    name: "High Value Credit",
    condition: "amount > 1000 && type == 'credit'",
    description: "Matches credit transactions over $1000"
  },
  {
    name: "Electronics Purchase",
    condition: "category == 'electronics'",
    description: "Matches all electronics purchases"
  }
]
```

### Sample Transactions
```javascript
[
  { id: 1, amount: 2500, type: "credit", category: "electronics" },
  { id: 2, amount: 120, type: "debit", category: "grocery" },
  { id: 3, amount: 800, type: "credit", category: "fashion" }
]
```

## SpEL Expression Examples

- `amount > 1000` - Amount greater than 1000
- `type == 'credit'` - Type equals "credit"
- `amount > 1000 && type == 'credit'` - Combined conditions
- `category == 'electronics' || category == 'fashion'` - Multiple categories
- `amount >= 500 && amount <= 2000` - Range check

## Architecture

### Backend Architecture
```
backend/
├── src/main/java/com/ruleengine/
│   ├── RuleEngineApplication.java        # Main application
│   ├── controller/
│   │   └── RuleController.java           # REST endpoints
│   ├── model/
│   │   ├── Rule.java                     # Rule model
│   │   ├── Transaction.java              # Transaction model
│   │   ├── EvaluationRequest.java        # Request DTO
│   │   └── EvaluationResponse.java       # Response DTO
│   ├── service/
│   │   ├── RuleEvaluationService.java    # SpEL evaluation logic
│   │   └── RuleStorageService.java       # In-memory storage
│   └── exception/
│       └── GlobalExceptionHandler.java   # Error handling
└── pom.xml                                # Maven configuration
```

### Frontend Architecture
```
app/
├── page.tsx              # Main dashboard page
├── layout.tsx            # Root layout
└── globals.css           # Luxury theme styles
```

## Design System

### Color Palette
- **Background**: Deep purple-black (oklch(0.08 0.01 285))
- **Primary (Gold)**: oklch(0.65 0.15 60)
- **Secondary (Purple)**: oklch(0.55 0.20 300)
- **Accent (Gold)**: oklch(0.65 0.15 60)

### Typography
- Font Family: Geist Sans & Geist Mono
- Luxury gradient headings
- Monospace for code/conditions

## Error Handling

The application includes comprehensive error handling:
- Invalid JSON format validation
- Rule condition syntax errors
- Network failure handling
- Empty input validation

## Future Enhancements

- Database persistence (PostgreSQL, MongoDB)
- Rule versioning and history
- Advanced rule operators (NOT, XOR)
- Bulk rule operations
- Rule testing and validation
- Performance metrics and analytics


