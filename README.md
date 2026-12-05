<div align="center">

# 🔗 QuickShrink

### **Intelligent Link Management Platform**

**Shrink links. Track everything. Own your reach.**

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![PRs](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/deepakprajapati8938-del/QuickShrink?style=for-the-badge&color=yellow)

<br/>

**🌐 [Live Demo](https://quickshrink.netlify.app/) • [Backend API](https://quickshrink.onrender.com)**

</div>

---

## 📖 About

**QuickShrink** is a full-stack URL shortener built with **React** and **Spring Boot**. It transforms long, messy URLs into clean, trackable links with real-time analytics — designed for creators, marketers, and teams who need to manage links at scale.

> *"Not just another URL shortener — it's a complete link intelligence platform."*

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 Authentication & Security
- JWT-based secure authentication
- Encrypted token storage
- Role-based API access control
- CORS configuration for production

</td>
<td width="50%">

### ⚡ URL Shortening
- Instant short URL generation
- Custom alias support (e.g., `/s/my-launch`)
- Duplicate alias detection
- One-click clipboard copy

</td>
</tr>
<tr>
<td width="50%">

### 📊 Analytics Dashboard
- Real-time click tracking
- Interactive bar chart visualization
- Sort by newest, oldest, most/least clicks
- Debounced instant search

</td>
<td width="50%">

### 🕐 Link Management
- Expiration dates for temporary links
- Automatic cleanup of expired URLs
- QR code generation & download
- Responsive link management UI

</td>
</tr>
<tr>
<td width="50%">

### 🎨 Modern UI/UX
- Framer Motion animations
- Dark theme with gradient accents
- Mobile-first responsive design
- Toast notifications for feedback

</td>
<td width="50%">

### 🏗️ Production Ready
- Docker containerization
- CI/CD deployment pipeline
- Environment-based configuration
- Database auto-migration (Hibernate)

</td>
</tr>
</table>

---

## 🏛️ Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐   │
│   │              React + Vite Frontend                       │   │
│   │  ┌─────────┐ ┌──────────┐ ┌────────┐ ┌──────────────┐  │   │
│   │  │  Auth    │ │ Dashboard│ │ Charts │ │  URL Manager │  │   │
│   │  │ (JWT)   │ │ (Query)  │ │(Chart) │ │ (CRUD + QR)  │  │   │
│   │  └─────────┘ └──────────┘ └────────┘ └──────────────┘  │   │
│   │                     │  Axios + React Query               │   │
│   └─────────────────────┼──────────────────────────────────┘   │
│                         │  REST API                              │
├─────────────────────────┼──────────────────────────────────────┤
│                         ▼                                        │
│   ┌──────────────────────────────────────────────────────────┐   │
│   │            Spring Boot Backend (Java)                    │   │
│   │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │   │
│   │  │   Auth   │ │   URL    │ │ Redirect │ │ Scheduled  │  │   │
│   │  │Controller│ │Controller│ │Controller│ │   Tasks    │  │   │
│   │  └────┬─────┘ └────┬─────┘ └────┬─────┘ └─────┬──────┘  │   │
│   │       │             │            │              │         │   │
│   │  ┌────▼─────────────▼────────────▼──────────────▼──────┐  │   │
│   │  │              Service Layer                          │  │   │
│   │  │   UserService  │  UrlMappingService  │  JWT Utils   │  │   │
│   │  └───────────────────────┬─────────────────────────────┘  │   │
│   │                          │                                 │   │
│   │  ┌───────────────────────▼─────────────────────────────┐  │   │
│   │  │           Hibernate / JPA (ORM)                     │  │   │
│   │  └───────────────────────┬─────────────────────────────┘  │   │
│   └──────────────────────────┼───────────────────────────────┘   │
│                              │                                    │
├──────────────────────────────┼──────────────────────────────────┤
│                              ▼                                    │
│              ┌──────────────────────────────┐                    │
│              │   PostgreSQL / MySQL Database │                    │
│              │                              │                    │
│              │  ┌────────┐ ┌──────────────┐ │                    │
│              │  │ Users  │ │  URLMappings │ │                    │
│              │  └────────┘ ├──────────────┤ │                    │
│              │             │  ClickEvents │ │                    │
│              │             └──────────────┘ │                    │
│              └──────────────────────────────┘                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|:-----------|:--------|
| **React 18** | UI library with hooks & context API |
| **Vite** | Lightning-fast build tool & dev server |
| **Tailwind CSS** | Utility-first CSS framework |
| **MUI (Material UI)** | Pre-built component library |
| **React Router v7** | Client-side routing |
| **React Query** | Server state management & caching |
| **React Hook Form** | Performant form handling |
| **Chart.js + react-chartjs-2** | Interactive analytics charts |
| **Framer Motion** | Smooth page & element animations |
| **Axios** | HTTP client for API calls |
| **qrcode.react** | QR code generation |
| **react-hot-toast** | Elegant notifications |

### Backend
| Technology | Purpose |
|:-----------|:--------|
| **Java 23** | Core language |
| **Spring Boot 3** | Application framework |
| **Spring Security** | Authentication & authorization |
| **Hibernate / JPA** | ORM & database management |
| **JWT (JSON Web Tokens)** | Stateless authentication |
| **MySQL** | Development database |
| **PostgreSQL** | Production database |
| **Maven** | Dependency management |

### DevOps & Tools
| Tool | Purpose |
|:-----|:--------|
| **Docker** | Containerized deployment |
| **Netlify** | Frontend hosting & CDN |
| **Render** | Backend hosting (free tier) |
| **Git** | Version control |

---

## 📁 Project Structure

```
QuickShrink/
│
├── 📂 url-shortener-react/          # Frontend (React + Vite)
│   ├── 📂 src/
│   │   ├── 📂 api/                  # Axios instance & config
│   │   ├── 📂 components/           # Reusable UI components
│   │   │   ├── 📂 Dashboard/        # Dashboard-specific components
│   │   │   │   ├── CreateNewShorten.jsx
│   │   │   │   ├── DashboardLayout.jsx
│   │   │   │   ├── Graph.jsx
│   │   │   │   ├── ShortenItem.jsx
│   │   │   │   ├── ShortenPopUp.jsx
│   │   │   │   └── ShortenUrlList.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── NavBar.jsx
│   │   │   └── Footer.jsx
│   │   ├── 📂 contextApi/           # React Context for auth state
│   │   ├── 📂 hooks/                # Custom hooks (useQuery)
│   │   ├── 📂 utils/                # Constants & helper functions
│   │   ├── AppRouter.jsx            # Route definitions
│   │   └── main.jsx                 # App entry point
│   ├── package.json
│   └── vite.config.js
│
├── 📂 url-shortener-sb/             # Backend (Spring Boot)
│   ├── 📂 src/main/java/com/url/shortener/
│   │   ├── 📂 controller/           # REST API controllers
│   │   ├── 📂 dtos/                 # Data Transfer Objects
│   │   ├── 📂 models/               # JPA entity classes
│   │   ├── 📂 repository/           # Database repositories
│   │   ├── 📂 security/             # JWT filter & config
│   │   │   └── 📂 jwt/              # JWT utility classes
│   │   ├── 📂 service/              # Business logic layer
│   │   └── UrlShortenerSbApplication.java
│   ├── 📂 src/main/resources/
│   │   └── application.properties   # App configuration
│   ├── Dockerfile                   # Docker build config
│   └── pom.xml                      # Maven dependencies
│
├── render.yaml                      # Render deployment config
├── setup.md                         # Local development guide
└── DEPLOY.md                        # Production deployment guide
```

---

## 🚀 Quick Start

### Prerequisites

| Requirement | Version |
|:------------|:--------|
| **Node.js** | 18+ |
| **Java** | 23 |
| **Maven** | 3.9+ |
| **MySQL/PostgreSQL** | Latest |

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/deepakprajapati8938-del/QuickShrink.git
cd QuickShrink
```

### 2️⃣ Backend Setup

```bash
cd url-shortener-sb

# Create database
mysql -u root -p -e "CREATE DATABASE url_shortener_db;"

# Set environment variables
export DATABASE_URL="jdbc:mysql://localhost:3306/url_shortener_db"
export DATABASE_USERNAME="root"
export DATABASE_PASSWORD="your_password"
export JWTS_SECRET_KEY="your-secret-key"

# Run the application
mvn spring-boot:run
```

> Backend will start on **http://localhost:8080**

### 3️⃣ Frontend Setup

```bash
cd url-shortener-react

# Install dependencies
npm install

# Create .env file
echo "VITE_BACKEND_URL=http://localhost:8080" > .env
echo "VITE_REACT_FRONT_END_URL=http://localhost:5173" >> .env

# Start development server
npm run dev
```

> Frontend will start on **http://localhost:5173**

---

## 🔑 Environment Variables

### Frontend (`url-shortener-react/.env`)

```env
VITE_BACKEND_URL=http://localhost:8080
VITE_REACT_FRONT_END_URL=http://localhost:5173
```

### Backend (System Environment)

```env
DATABASE_URL=jdbc:mysql://localhost:3306/url_shortener_db
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
DATABASE_DRIVER=com.mysql.cj.jdbc.Driver
DATABASE_DIALECT=org.hibernate.dialect.MySQLDialect
JWTS_SECRET_KEY=your-strong-secret-key
FRONTEND_URL=http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|:-------|:---------|:------------|:-----|
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login and get JWT token | ❌ |
| `POST` | `/api/urls/shorten` | Create a short URL | ✅ |
| `GET` | `/api/urls/my` | Get all user's shortened URLs | ✅ |
| `GET` | `/api/urls/total-clicks` | Get click analytics data | ✅ |
| `GET` | `/s/:shortUrl` | Redirect to original URL | ❌ |

---

## 🖥️ Screenshots

> *The UI features a modern dark theme with gradient accents, smooth Framer Motion animations, and a fully responsive design.*

### Landing Page
- Animated hero section with grid background
- Feature cards with hover effects
- Stats showcase with scroll animations

### Dashboard
- Interactive click analytics chart
- Sortable & searchable link list
- QR code generation for each link

### Authentication
- Secure JWT-based login/register
- Form validation with error feedback
- Protected route redirection

---

## 🧪 Key Technical Highlights

### 🔐 Security Implementation
```
Request → JwtAuthenticationFilter → Token Validation → Controller → Response
              ↓ (invalid)
           401 Unauthorized
```

### 📊 Analytics Pipeline
```
User Clicks Short URL → RedirectController → ClickEvent Saved → 
Schedule Cleanup Task → Total Clicks Aggregated → Dashboard Chart
```

### ⚡ Performance Optimizations
- **Debounced Search** — 200ms delay prevents excessive re-renders
- **React Query Caching** — Minimizes redundant API calls
- **Memoized Filtering** — `useMemo` for efficient list operations
- **Vite HMR** — Instant feedback during development

---

## 🐳 Docker Deployment

```bash
# Build backend image
cd url-shortener-sb
docker build -t quickshrink-backend .

# Run with PostgreSQL
docker run -p 8080:8080 \
  -e DATABASE_URL="jdbc:postgresql://host.docker.internal:5432/url_shortener_db" \
  -e DATABASE_USERNAME="postgres" \
  -e DATABASE_PASSWORD="your_password" \
  -e JWTS_SECRET_KEY="your-secret-key" \
  quickshrink-backend
```

---

## 🌐 Deployment

| Platform | Service | URL |
|:---------|:--------|:----|
| **Netlify** | Frontend | [quickshrink.netlify.app](https://quickshrink.netlify.app/) |
| **Render** | Backend API | [quickshrink.onrender.com](https://quickshrink.onrender.com/) |
| **Render/Neon** | PostgreSQL | Managed Database |

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📋 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Abhisar Joshi**

[![GitHub](https://img.shields.io/badge/GitHub-joshi--abhisar-181717?style=for-the-badge&logo=github)](https://github.com/joshi-abhisar)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Abhisar_Joshi-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/abhisar-joshi-5a1a922a9/)

---

## 🙏 Support

If you found this project helpful, please give it a ⭐ on GitHub!

<div align="center">

**Built with ❤️ using React, Spring Boot & modern web technologies**

![Visitor Count](https://komarev.com/ghpvc/?username=deepakprajapati8938-del&color=blue&style=for-the-badge)

</div>
