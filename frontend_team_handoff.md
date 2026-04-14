# Supply Chain Application - Frontend API Blueprint

This document is the official contract for connecting the Angular UI to the Spring Boot Backend. Both Team A (Consumer Dashboard) and Team B (Supplier Dashboard) will share this backend.

---

## 1. Authentication & Security (For Both Teams)
The backend uses **JWT (JSON Web Tokens)** for session management and security.
- When a user logs in or registers successfully, the server will return a `"token"` in the JSON payload.
- Your Angular `AuthService` must save this token (e.g., in `localStorage`) and attach it as an HTTP Bearer header to securely access all following endpoints.

---

## 2. Team A: Consumer UI Blueprint
**Goal:** Build the Buyer/Consumer Dashboard.

### Authentication
- **Login:** `POST /api/consumers/login` 
  - Expects JSON: `{ "email": "...", "password": "..." }`
  - Returns: `token`, `Consumer`
- **Register:** `POST /api/consumers/register`
  - Expects JSON: `{ "name": "...", "email": "...", "phone": "...", "password": "...", "confirmPassword": "..." }`

### Dashboard Data 
Use the Consumer ID you received from the Login response to fetch their personalized flow of data.
- **Get My Dashboard Orders:** `GET /api/consumers/{id}/orders` 
  - *Returns a list of orders strictly belonging to the logged-in Consumer.*
- **View Order Items Details:** `GET /api/orders/{id}/items`
  - *When the user clicks on an Order, use this to fetch the items tied to that specific Order.*

---

## 3. Team B: Supplier UI Blueprint
**Goal:** Build the Seller/Supplier Dashboard.

### Authentication
- **Login:** `POST /api/suppliers/login` *(Backend completion pending)*
- **Register:** `POST /api/suppliers/register` *(Backend completion pending)*

### Dashboard Data 
Use the Supplier ID you received from the Login response to fetch their personalized flow of data.
- **Manage My Materials:** `GET /api/suppliers/{id}/materials`
  - *Returns a list of Raw Materials that belong strictly to the logged-in Supplier.*
- **Manage My Inventory/Stock:** `GET /api/suppliers/{id}/availability`
- **Manage My Set Prices:** `GET /api/suppliers/{id}/pricing`
- **Manage My Active Contracts:** `GET /api/suppliers/{id}/contracts`
- **View My Material Ratings:** `GET /api/suppliers/{id}/ratings`
- **View My Supplier Reviews:** `GET /api/suppliers/{id}/reviews`

---

## 4. Public Views (Shared by Both Teams)
- **Public Marketplace:** `GET /api/raw-materials`
  - *Fetches all available Raw Materials on the platform so a Consumer can browse globally.*
- **Material Quality Ratings:** `GET /api/raw-materials/{id}/ratings`
