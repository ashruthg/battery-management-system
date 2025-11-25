# 🔋 Battery Management System

A backend system to **store and fetch battery data** sent from electric vehicle batteries.  
Built using **Node.js, Express.js, SQLite, and JWT Authentication**.   

---

## 📌 Features

### ✔ Battery Data Storage 
- Store battery readings: `current`, `voltage`, `temperature`
- Server automatically stores timestamp in **UTC**
- Composite primary key → `(battery_id, time)`
- Indexed `(battery_id, time)` for fast querying

---

## 🔗 REST API Endpoints

### Store Data  
**POST** `/api/battery/data`  
Body:
```json
{
  "battery_id": "1001",
  "current": 15.2,
  "voltage": 48.7,
  "temperature": 37.1
}
```
---
### Get All Battery Data

**GET** `/api/battery/`

---
### Get Data for One Battery

**GET** `/api/battery/:id`

---

### Get One Field of a Battery

**GET** `/api/battery/:id/:field`

---

### Get Field Values Between Start & End Time

Accepts **ANY user-friendly date format**  
**GET** `/api/battery/:id/:field?start=DATE&end=DATE`

Example:

`/api/battery/bat101/current?start=2024-01-01&end=2024-01-02
`

---

## 🔐 Authentication (JWT)

### Login

**POST** `/api/auth/login`  
Body:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Response:

```json
{
  "token": "..."
}
```

Use token in protected routes:

`Authorization: Bearer <token>
`

➡ All battery routes require valid JWT

---

## 🗄 Database

### SQLite Schema
```sql
CREATE TABLE IF NOT EXISTS battery_data(
  battery_id TEXT NOT NULL,
  time TEXT NOT NULL,
  current REAL,
  voltage REAL,
  temperature REAL,
  PRIMARY KEY (battery_id, time)
);
```
### Indexing

```sql
CREATE INDEX IF NOT EXISTS idx_battery_time 
ON battery_data (battery_id, time);
```

### Timestamp Handling

* Server uses:
```
new Date().toISOString()
```
* Ensures consistency across timezones

---

## 🚀 Tech Stack

* Node.js
* Express.js
* SQLite / sqlite3
* JWT Authentication
* bcrypt
* dotenv

---

## 📂 Folder Structure

```
battery-project/
│
├── server.js
├── battery.db
├── .env
│
├── controllers/
│   ├── batteryController.js
│   └── authController.js
│
├── routes/
│   ├── batteryRoutes.js
│   └── authRoutes.js
│
├── middleware/
│   └── auth.js
│
└── db/
    └── database.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Install dependencies

```
npm install
```

### 2️⃣ Create `.env`

```
JWT_SECRET=your_secret_key_here
```

### 3️⃣ Start Server

```
node server.js
```

Runs on:  
➡ **<http://localhost:3000/>**

---

### 🔑 Demo Login (Local Development Only)

Use these credentials only for testing on localhost:

username: admin

password: admin123

---
## 📌 Notes

* Supports multiple date formats:
```
2024-01-01
2024/01/01
01-01-2024
2024-01-01 12:00
```
