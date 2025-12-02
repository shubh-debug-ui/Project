# Frontend API Endpoints Documentation

## Base URL
```
http://localhost:3000
```

## Authentication APIs

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student" // or "admin"
}
```

**Response:**
```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student"
}
```

**Frontend Usage:**
```javascript
import { api } from "../lib/axios";

const response = await api.post("/auth/register", {
  name: "John Doe",
  email: "john@example.com",
  password: "password123",
  role: "student"
});
```

---

### 2. Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

**Frontend Usage:**
```javascript
const response = await api.post("/auth/login", {
  email: "john@example.com",
  password: "password123"
});

// Store token
localStorage.setItem("token", response.data.token);
```

---

## Users APIs (Requires Authentication)

**Note:** All users APIs require JWT token in Authorization header. The axios interceptor automatically adds it.

### 3. Get Current User Profile
**GET** `/users/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student"
}
```

**Frontend Usage:**
```javascript
const response = await api.get("/users/me");
const user = response.data;
```

---

### 4. Get All Users (Admin Only)
**GET** `/users`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "user_id_1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  },
  {
    "id": "user_id_2",
    "name": "Jane Admin",
    "email": "jane@example.com",
    "role": "admin"
  }
]
```

**Frontend Usage:**
```javascript
const response = await api.get("/users");
const users = response.data;
```

---

### 5. Get User by ID
**GET** `/users/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student"
}
```

**Frontend Usage:**
```javascript
const userId = "user_id_here";
const response = await api.get(`/users/${userId}`);
const user = response.data;
```

---

### 6. Create User (Admin Only)
**POST** `/users`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "New User",
  "email": "newuser@example.com",
  "password": "password123",
  "role": "student" // or "admin"
}
```

**Response:**
```json
{
  "id": "new_user_id",
  "name": "New User",
  "email": "newuser@example.com",
  "role": "student"
}
```

**Frontend Usage:**
```javascript
const response = await api.post("/users", {
  name: "New User",
  email: "newuser@example.com",
  password: "password123",
  role: "student"
});
```

---

### 7. Update User
**PUT** `/users/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com"
  // Note: Students cannot change role
}
```

**Response:**
```json
{
  "id": "user_id",
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "student"
}
```

**Frontend Usage:**
```javascript
const userId = "user_id_here";
const response = await api.put(`/users/${userId}`, {
  name: "Updated Name",
  email: "updated@example.com"
});
```

---

### 8. Delete User (Admin Only)
**DELETE** `/users/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "user_id",
  "name": "Deleted User",
  "email": "deleted@example.com",
  "role": "student"
}
```

**Frontend Usage:**
```javascript
const userId = "user_id_here";
const response = await api.delete(`/users/${userId}`);
```

---

## Error Handling

### Error Response Format
```json
{
  "statusCode": 401,
  "message": "Invalid email",
  "error": "Unauthorized"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized (Invalid token or credentials)
- `403` - Forbidden (Insufficient permissions)
- `404` - Not Found
- `409` - Conflict (Email already exists)
- `500` - Server Error

---

## Frontend API Client Setup

The API client is already configured in `lib/axios.js`:

```javascript
import { api } from "../lib/axios";

// All requests automatically include JWT token from localStorage
// 401 errors automatically redirect to /login
```

---

## Complete CRUD Example

```javascript
import { api } from "../lib/axios";

// CREATE
const createUser = async (userData) => {
  const res = await api.post("/users", userData);
  return res.data;
};

// READ (All)
const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

// READ (One)
const getUser = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

// UPDATE
const updateUser = async (id, userData) => {
  const res = await api.put(`/users/${id}`, userData);
  return res.data;
};

// DELETE
const deleteUser = async (id) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};
```

---

## Role-Based Access

- **Admin**: Can access all endpoints (create, read, update, delete all users)
- **Student**: Can only read/update their own profile (`/users/me` and `/users/:their_id`)

