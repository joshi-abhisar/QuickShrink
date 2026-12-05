# Traxl Setup Guide (Local + Deployment)

This guide covers:
- local development setup for frontend and backend
- environment configuration
- database setup (MySQL/PostgreSQL)
- production deployment patterns

Project structure:
- `url-shortener-react` -> React + Vite frontend
- `url-shortener-sb` -> Spring Boot backend

---

## 1) Prerequisites

Install these first:
- **Git**
- **Node.js 18+** and npm
- **Java 23** (matches current backend `pom.xml`)
- **Maven 3.9+** (recommended)
- **MySQL 8+** or **PostgreSQL 14+**

Check versions:

```bash
node -v
npm -v
java -version
mvn -v
```

If `mvn` is not available:
- install Maven and restart terminal
- or regenerate Maven wrapper (see backend section)

---

## 2) Clone and Install Dependencies

From repository root:

```bash
cd "x:\Deepak\UseCases\AI Projects\QuickShrink-upgraded"
```

Frontend install:

```bash
cd "url-shortener-react"
npm install
```

Backend dependencies are resolved automatically by Maven at runtime/build.

---

## 3) Environment Variables

### 3.1 Frontend (`url-shortener-react/.env`)

Create `.env` inside `url-shortener-react`:

```dotenv
VITE_BACKEND_URL=http://localhost:8080
VITE_REACT_FRONT_END_URL=http://localhost:5173
```

Notes:
- `VITE_BACKEND_URL` is used for API calls and redirect resolution.
- `VITE_REACT_FRONT_END_URL` is used to build shareable short links like `/s/:url`.

### 3.2 Backend (system env vars or `.env` loaded by runtime)

The backend reads these values in `application.properties`:

```dotenv
DATABASE_URL=jdbc:mysql://localhost:3306/url_shortener_db
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
DATABASE_DRIVER=com.mysql.cj.jdbc.Driver
DATABASE_DIALECT=org.hibernate.dialect.MySQLDialect
JWTS_SECRET_KEY=replace-with-strong-random-secret
```

For PostgreSQL instead:

```dotenv
DATABASE_URL=jdbc:postgresql://localhost:5432/url_shortener_db
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_DRIVER=org.postgresql.Driver
DATABASE_DIALECT=org.hibernate.dialect.PostgreSQLDialect
JWTS_SECRET_KEY=replace-with-strong-random-secret
```

PowerShell example for current terminal session:

```powershell
$env:DATABASE_URL="jdbc:mysql://localhost:3306/url_shortener_db"
$env:DATABASE_USERNAME="root"
$env:DATABASE_PASSWORD="your_password"
$env:DATABASE_DRIVER="com.mysql.cj.jdbc.Driver"
$env:DATABASE_DIALECT="org.hibernate.dialect.MySQLDialect"
$env:JWTS_SECRET_KEY="replace-with-strong-random-secret"
```

---

## 4) Database Setup

Create database:

MySQL:

```sql
CREATE DATABASE url_shortener_db;
```

PostgreSQL:

```sql
CREATE DATABASE url_shortener_db;
```

No manual table creation is required:
- `spring.jpa.hibernate.ddl-auto=update` auto-manages schema changes on startup.

---

## 5) Run Locally

## 5.1 Start Backend (`url-shortener-sb`)

Use Maven (recommended):

```bash
cd "url-shortener-sb"
mvn spring-boot:run
```

Backend default URL:
- `http://localhost:8080`

If Maven wrapper is broken/missing metadata:
- this repo currently has `mvnw.cmd` but may not include `.mvn/wrapper/maven-wrapper.properties`
- regenerate wrapper once Maven is installed:

```bash
cd "url-shortener-sb"
mvn -N wrapper:wrapper
.\mvnw.cmd spring-boot:run
```

## 5.2 Start Frontend (`url-shortener-react`)

```bash
cd "url-shortener-react"
npm run dev
```

Frontend default URL:
- `http://localhost:5173`

---

## 6) Build for Production (Local Verification)

Frontend:

```bash
cd "url-shortener-react"
npm run build
```

Backend:

```bash
cd "url-shortener-sb"
mvn clean package -DskipTests
```

Run packaged backend jar:

```bash
java -jar target/url-shortener-sb-0.0.1-SNAPSHOT.jar
```

---

## 7) Deployment Overview

Recommended split:
- **Frontend**: Netlify or Vercel
- **Backend**: Render, Railway, Fly.io, or any JVM host
- **Database**: Managed MySQL/PostgreSQL (Neon, Supabase, Railway, PlanetScale, RDS, etc.)

Important production behavior:
- frontend short URL base must point to your deployed frontend domain
- frontend API base must point to your deployed backend domain
- backend CORS/security must allow frontend origin

---

## 8) Deploy Frontend (Netlify Example)

Create Netlify site connected to this repo.

Build settings:
- Base directory: `url-shortener-react`
- Build command: `npm run build`
- Publish directory: `url-shortener-react/dist`

Environment variables in Netlify:

```dotenv
VITE_BACKEND_URL=https://your-backend-domain.com
VITE_REACT_FRONT_END_URL=https://your-frontend-domain.netlify.app
```

If using SPA routing, add redirect config (`url-shortener-react/public/_redirects`):

```txt
/*    /index.html   200
```

---

## 9) Deploy Backend (Render Example)

Create a new **Web Service** from repo.

Service settings:
- Root directory: `url-shortener-sb`
- Runtime: Java
- Build command: `mvn clean package -DskipTests`
- Start command: `java -jar target/url-shortener-sb-0.0.1-SNAPSHOT.jar`

Set backend environment variables in Render:

```dotenv
DATABASE_URL=jdbc:postgresql://<host>:<port>/<db>
DATABASE_USERNAME=<username>
DATABASE_PASSWORD=<password>
DATABASE_DRIVER=org.postgresql.Driver
DATABASE_DIALECT=org.hibernate.dialect.PostgreSQLDialect
JWTS_SECRET_KEY=<strong-secret>
```

After deployment, update frontend:
- `VITE_BACKEND_URL=https://<render-service>.onrender.com`

---

## 10) Docker Deployment (Optional)

There is a backend `Dockerfile` in `url-shortener-sb`.

Build backend image:

```bash
cd "url-shortener-sb"
docker build -t traxl-backend .
```

Run backend container:

```bash
docker run --rm -p 8080:8080 ^
  -e DATABASE_URL="jdbc:postgresql://host.docker.internal:5432/url_shortener_db" ^
  -e DATABASE_USERNAME="postgres" ^
  -e DATABASE_PASSWORD="your_password" ^
  -e DATABASE_DRIVER="org.postgresql.Driver" ^
  -e DATABASE_DIALECT="org.hibernate.dialect.PostgreSQLDialect" ^
  -e JWTS_SECRET_KEY="replace-with-strong-random-secret" ^
  traxl-backend
```

(`^` line continuation shown for Windows `cmd`; use backslash in bash shells.)

---

## 11) Smoke Test Checklist

After both apps are up:
- open frontend home page
- register/login works
- create short URL works
- custom alias creation works
- duplicate alias returns friendly error
- expiration link returns expired page after deadline
- dashboard search/sort works
- QR panel opens and PNG download works

---

## 12) Common Issues

- **`mvn` not recognized**
  - install Maven and restart terminal

- **`mvnw.cmd` fails with missing `.mvn/wrapper/...`**
  - run `mvn -N wrapper:wrapper` in `url-shortener-sb`

- **Frontend cannot reach backend**
  - verify `VITE_BACKEND_URL`
  - confirm backend is running on correct host/port
  - verify CORS configuration for deployed frontend domain

- **JWT/auth errors**
  - ensure `JWTS_SECRET_KEY` is set and stable between restarts in production

- **DB connection errors**
  - check JDBC URL/driver/dialect match selected database engine

---

## 13) Recommended Next Improvements

- add `docker-compose.yml` for one-command local startup (db + backend + frontend)
- commit `.env.example` files for frontend and backend
- fix Maven wrapper files in repo so `mvnw` works out of the box
- add CI pipeline (build/test/deploy)
