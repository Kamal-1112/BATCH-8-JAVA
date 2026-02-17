# Campus Resource Manager - Setup Guide

## Prerequisites
- Java 21+ (JDK 25.0.2 installed)
- Node.js 18+ with npm
- PostgreSQL database (Supabase configured)

## Backend Setup

### 1. Set JAVA_HOME Environment Variable
```cmd
set JAVA_HOME=C:\Program Files\Java\jdk-25.0.2
```

Or in PowerShell:
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-25.0.2"
```

### 2. Build and Run Backend
```cmd
cd backend
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

The backend will start on `http://localhost:8080`

## Frontend Setup

### 1. Install Dependencies
```cmd
npm install
```

### 2. Run Development Server
```cmd
npm run dev
```

The frontend will start on `http://localhost:5173`

### 3. Build for Production
```cmd
npm run build
```

## Database Configuration

The application is configured to use Supabase PostgreSQL:
- Database URL: `jdbc:postgresql://aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres`
- Configuration file: `backend/src/main/resources/application.properties`

## Fixed Issues

1. ✅ Added missing Lombok dependency to `pom.xml`
2. ✅ Backend compiles successfully (25 source files)
3. ✅ Frontend builds successfully
4. ✅ All dependencies installed correctly

## Running the Application

1. Start the backend server first (port 8080)
2. Start the frontend development server (port 5173)
3. Access the application at `http://localhost:5173`

## Default Login Credentials

Check `DataInitializer.java` for seeded users.
