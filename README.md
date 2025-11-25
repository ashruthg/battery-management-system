---
title: Project Name
---

# Project Name

Brief description of what this project does and why it's useful.

## Features

- ⚡ Feature 1: Description
- 🔧 Feature 2: Description  
- 📱 Feature 3: Description
- 🚀 Feature 4: Description

## Installation

### Prerequisites

- Node.js 14+ / Python 3.8+ / [Runtime requirement]
- [Other requirements]

### Quick Start

```bash
# Clone the repository
git clone https://github.com/username/project-name.git

# Navigate to project directory
cd project-name

# Install dependencies
npm install  # or pip install -r requirements.txt

# Run the application
npm start    # or python main.py
```

## Usage

### Basic Example

```javascript
// Quick example of how to use the project
const project = require('project-name');

const result = project.doSomething({
  option1: 'value1',
  option2: 'value2'
});

console.log(result);
```

### Advanced Usage

More complex examples and configuration options.

```javascript
// Advanced configuration
const config = {
  feature1: true,
  feature2: {
    option: 'custom-value'
  }
};
```

## API Reference

### Methods

#### `methodName(parameters)`

Description of what this method does.

**Parameters:**

- `param1` (string): Description
- `param2` (number, optional): Description

**Returns:** Description of return value

**Example:**

```javascript
const result = methodName('example', 42);
```

## Configuration

Create a `config.json` file in the root directory:

```json
{
  "setting1": "value1",
  "setting2": true,
  "setting3": {
    "nested": "option"
  }
}
```

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md).

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- 📖 [Documentation](https://docs.example.com)
- 🐛 [Issue Tracker](https://github.com/username/project-name/issues)
- 💬 [Discussions](https://github.com/username/project-name/discussions)

## Acknowledgments

- [Library/Tool Name](link) - Description of how it helped
- [Contributor Name](link) - Special thanks for contribution

---

Made with ❤️ using [MDEdit.ai](https://mdedit.ai) - AI-powered Markdown editor for tech writers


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
