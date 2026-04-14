# SodaLime – Dev Session Log

**Project:** RawSource – Supply Chain Procurement System  
**Stack:** Angular 19 (frontend) + Spring Boot 3.5 + PostgreSQL 17 (backend)

---

## What We Built Today

### 1. Explored & Understood the Full Project Structure
- Backend lives in `RawSource-FinalDraft (backend)/supply-chain` — Spring Boot with full REST API, JWT auth, JPA entities matching the ER diagram
- Frontend lives in `SodaLime/UserProject` — Angular 19, had scaffolded modules (auth, dashboard, core) but no backend connection
- Read `frontend_team_handoff.md` as the API contract between both teams

---

### 2. Created Core Angular Infrastructure

**Models** (`core/models/models.ts`)
- TypeScript interfaces for all backend entities: `Consumer`, `Order`, `OrderItem`, `RawMaterial`, `QualityRating`, `AuthResponse`

**AuthService** (`core/services/auth.service.ts`)
- Calls `POST /api/consumers/login` and `POST /api/consumers/register`
- Stores JWT token + user object in `localStorage`
- Exposes `currentUser$` BehaviorSubject and `isLoggedIn()` helper

**ApiService** (`core/services/api.service.ts`)
- `getMyOrders(consumerId)` → `GET /api/consumers/{id}/orders`
- `getOrderItems(orderId)` → `GET /api/orders/{id}/items`
- `getAllMaterials()` → `GET /api/raw-materials`
- `getMaterialRatings(materialId)` → `GET /api/raw-materials/{id}/ratings`
- Attaches Bearer token header on all authenticated calls

**Auth Guard** (`core/guards/auth.guard.ts`)
- Protects `/dashboard` route, redirects to `/auth/login` if not logged in

---

### 3. Wired Up Auth Components
- `LoginComponent` — now calls `AuthService.login()`, shows error messages, redirects to `/dashboard` on success
- `RegisterComponent` — renamed `username → name`, added `phone` field to match backend contract, calls `AuthService.register()`

---

### 4. Built Dashboard Components

**Consumer Dashboard** (`dashboard/components/consumer-dashboard/`)
- Shows logged-in user's orders
- Click any order to expand and fetch its items via `GET /api/orders/{id}/items`
- Logout button

**Marketplace** (`dashboard/components/marketplace/`)
- Public page — lists all raw materials from `GET /api/raw-materials`
- Hover over a card lazily loads quality ratings for that material

---

### 5. Fixed Routing & Module Wiring
- `app-routing.module.ts` — added `/dashboard` (guarded), `/marketplace` (public), wildcard redirect
- `dashboard-routing.module.ts` — lazy loads both dashboard components
- `app.module.ts` — added `HttpClientModule`
- `core.module.ts` — removed circular `AppRoutingModule` import, added `RouterModule`
- `landing.component.html` — updated copy and `routerLink`s for RawSource branding

---

### 6. Fixed Backend Issues

**Corrupted `application.properties`**
- A stray `cla` string on line 3 was breaking Spring Boot startup
- Removed it — file is clean now

**PostgreSQL password**
- `DB_PASSWORD` env var was never set — replaced with hardcoded `akash` in `application.properties` for local dev
- Ran `ALTER USER postgres WITH PASSWORD 'akash';` in psql shell
- Created the `supply_chain` database manually: `CREATE DATABASE supply_chain;`

---

## Last Update — Backend is Running ✅

**Final issue:** Port 8080 was already occupied by another process.  
**Fix:** Kill the process holding port 8080, then rerun.

```bash
# Find the process using port 8080
netstat -ano | findstr :8080

# Kill it (replace <PID> with the actual number)
taskkill /PID <PID> /F

# Then start the backend
cd "RawSource-FinalDraft (backend)/supply-chain"
mvn spring-boot:run
```

---

## Running the Full Stack

**Backend** (Terminal 1):
```bash
cd "c:\Users\PC\Downloads\SodaLime\RawSource-FinalDraft (backend)\supply-chain"
mvn spring-boot:run
# Runs on http://localhost:8080
# Swagger UI: http://localhost:8080/swagger-ui.html
```

**Frontend** (Terminal 2):
```bash
cd "c:\Users\PC\Downloads\SodaLime\SodaLime\UserProject"
ng serve
# Runs on http://localhost:4200
```

---

## API Reference (from frontend_team_handoff.md)

### Consumer (Team A)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/consumers/login` | Login, returns `token` + `consumer` |
| POST | `/api/consumers/register` | Register new consumer |
| GET | `/api/consumers/{id}/orders` | Get all orders for logged-in consumer |
| GET | `/api/orders/{id}/items` | Get items for a specific order |

### Supplier (Team B) — Auth pending on backend
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/suppliers/{id}/materials` | Supplier's materials |
| GET | `/api/suppliers/{id}/availability` | Supplier's stock |
| GET | `/api/suppliers/{id}/pricing` | Supplier's prices |
| GET | `/api/suppliers/{id}/contracts` | Supplier's contracts |
| GET | `/api/suppliers/{id}/ratings` | Quality ratings |
| GET | `/api/suppliers/{id}/reviews` | Supplier reviews |

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/raw-materials` | All materials (marketplace) |
| GET | `/api/raw-materials/{id}/ratings` | Quality ratings for a material |
