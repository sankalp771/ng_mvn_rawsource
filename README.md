# RawSource — Supply Chain Procurement System

A full-stack web application for finding the best quality raw materials at the lowest cost. Consumers can browse materials, place orders, and track them. Suppliers manage inventory, pricing, and contracts.

**Stack:** Angular 19 · Spring Boot 3.5 · PostgreSQL 17 · JWT Auth

---

## Prerequisites

Make sure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 17+ | https://www.oracle.com/java/technologies/downloads/ |
| Apache Maven | 3.8+ | https://maven.apache.org/download.cgi |
| Node.js | 18+ | https://nodejs.org/ |
| Angular CLI | 19+ | `npm install -g @angular/cli` |
| PostgreSQL | 15+ | https://www.postgresql.org/download/ |

---

## 1. Database Setup

Open **psql** or **pgAdmin** and run:

```sql
CREATE DATABASE supply_chain;
```

---

## 2. Backend Setup

### 2.1 Configure database credentials

Navigate to `backend/src/main/resources/` and copy the template:

```bash
cp application.properties.template application.properties
```

Edit `application.properties` and fill in your credentials:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/supply_chain
spring.datasource.username=postgres
spring.datasource.password=YOUR_DB_PASSWORD_HERE
```

### 2.2 Run the backend

```bash
cd backend
mvn spring-boot:run
```

Backend starts at **http://localhost:8080**

> If port 8080 is already in use, find and kill the process:
> ```bash
> # Windows
> netstat -ano | findstr :8080
> taskkill /PID <PID> /F
> ```

### 2.3 Verify

- API base: http://localhost:8080/api
- Swagger UI: http://localhost:8080/swagger-ui.html

---

## 3. Frontend Setup

### 3.1 Install dependencies

```bash
cd frontend
npm install
```

### 3.2 Run the frontend

```bash
ng serve
```

Frontend starts at **http://localhost:4200**

---

## 4. Project Structure

```
ng_mvn_rawsource/
├── backend/                        # Spring Boot application
│   ├── src/main/java/.../
│   │   ├── config/                 # Security, CORS, Jackson, Swagger
│   │   ├── controller/             # REST controllers for all entities
│   │   ├── entity/                 # JPA entities (Consumer, Supplier, Order...)
│   │   ├── repository/             # Spring Data JPA repositories
│   │   └── exception/              # Global exception handler
│   ├── src/main/resources/
│   │   ├── application.properties.template   # Config template (copy & fill)
│   │   └── db/                     # schema.sql, data.sql, drop.sql
│   └── pom.xml
│
├── frontend/                       # Angular 19 application
│   └── src/app/
│       ├── core/
│       │   ├── models/             # TypeScript interfaces matching backend entities
│       │   ├── services/           # AuthService, ApiService
│       │   └── guards/             # Auth route guard
│       ├── auth/                   # Login & Register components
│       ├── dashboard/
│       │   └── components/
│       │       ├── consumer-dashboard/   # Orders view
│       │       └── marketplace/          # Browse all raw materials
│       └── shared/
│
├── frontend_team_handoff.md        # API contract reference
├── dev_session_log.md              # Dev session notes
└── .gitignore
```

---

## 5. API Reference

### Consumer Auth
| Method | Endpoint | Body |
|--------|----------|------|
| POST | `/api/consumers/register` | `{ name, email, phone, password, confirmPassword }` |
| POST | `/api/consumers/login` | `{ email, password }` |

Both return `{ token, consumer }` on success. Store the token and send it as `Authorization: Bearer <token>` on all subsequent requests.

### Consumer Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/consumers/{id}/orders` | All orders for logged-in consumer |
| GET | `/api/orders/{id}/items` | Items within a specific order |

### Public Marketplace
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/raw-materials` | All available materials |
| GET | `/api/raw-materials/{id}/ratings` | Quality ratings for a material |

### Supplier (auth endpoints pending)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/suppliers/{id}/materials` | Supplier's materials |
| GET | `/api/suppliers/{id}/availability` | Supplier's stock |
| GET | `/api/suppliers/{id}/pricing` | Supplier's prices |
| GET | `/api/suppliers/{id}/contracts` | Supplier's contracts |
| GET | `/api/suppliers/{id}/reviews` | Supplier's reviews |
| GET | `/api/suppliers/{id}/ratings` | Quality ratings |

---

## 6. Common Issues

**`password authentication failed for user "postgres"`**
→ Make sure `application.properties` has the correct password. Run `ALTER USER postgres WITH PASSWORD 'yourpassword';` in psql.

**`supply_chain database does not exist`**
→ Run `CREATE DATABASE supply_chain;` in psql.

**Port 8080 already in use**
→ Kill the process using that port (see step 2.2 above).

**`ng: command not found`**
→ Run `npm install -g @angular/cli` first.
