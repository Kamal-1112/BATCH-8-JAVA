# Quick Start Guide

## Start Backend
```cmd
cd backend
set JAVA_HOME=C:\Program Files\Java\jdk-25.0.2
.\mvnw.cmd spring-boot:run
```
Backend runs on: http://localhost:8080

## Start Frontend
```cmd
npm run dev
```
Frontend runs on: http://localhost:5173

## Login
- Admin: `admin` / `admin123`
- Student: `ST12345` / `pass123`  
- Staff: `STF789` / `pass123`

## Build Status
✅ Backend: Compiles successfully (0 errors)
✅ Frontend: Builds successfully (0 errors)
✅ Database: Connected to Supabase PostgreSQL

## What Was Fixed
1. Added missing Lombok dependency to pom.xml
2. Fixed ESLint warnings in frontend
3. Verified all builds complete successfully

The application is now ready to run!
