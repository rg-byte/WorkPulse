<div align="center">

# ⚡ WorkPulse

### Employee Management System — people, teams and payroll in one clean dashboard

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)


</div>

---

## 📖 About

**WorkPulse** is a full-stack MERN application for managing employee records and organisational data. HR teams can register employees, organise them into departments, search and filter the workforce, and read live reports on headcount and payroll, with CSV export for offline use.

It is built around a clean REST API, server-side pagination and MongoDB aggregation pipelines, so it keeps responding quickly as the data grows.

> 💡 Built from the *Employee Management System* task brief of a virtual internship task list, then extended into a complete, deployable full-stack project.

---

## ✨ Features

### 👥 Employee Management
- Register, view, update and delete employee records
- Employee ID, email, phone, designation, salary, joining date and status (active / inactive)
- Field-level validation errors shown right under each input

### 🏢 Department Management
- Create, rename and delete departments
- Live employee count on every department card
- A department that still has employees cannot be deleted (protects data integrity)

### 🔎 Search, Filter and Sort
- Debounced search across name, email, employee ID and designation
- Filter by department and status
- Sort by name, salary, joining date or newest added
- Server-side pagination

### 📊 Reports Dashboard
- KPI cards: total, active and inactive employees, departments, active payroll, average salary
- Department-wise breakdown with headcount bars, payroll and average salary
- Recent joiners
- One-click **CSV export** of all employees

### 🎨 Polished UX
- Responsive layout (sidebar on desktop, top bar on mobile)
- Loading skeletons, empty states, confirmation dialogs and toast notifications

---

## 📸 Screenshots

| Dashboard | Employees |
|:---:|:---:|
| ![Dashboard](docs/screenshots/dashboard.png.png) | ![Employees](docs/screenshots/employees.png.png) |

| Add / Edit Employee | Departments |
|:---:|:---:|
| ![Employee form](docs/screenshots/employee-form.png.png) | ![Departments](docs/screenshots/departments.png.png) |

---

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, Vite, React Router, Tailwind CSS, Axios, Lucide Icons |
| **Backend** | Node.js, Express |
| **Database** | MongoDB with Mongoose (MongoDB Atlas) |
| **Security and performance** | Helmet, CORS allow-list, validator, compression |

---

## 🗂️ Project Structure

```
workpulse-employee-management/
├── client/                         # React frontend
│   └── src/
│       ├── api/                    # all HTTP calls (axios) in one place
│       ├── components/
│       │   ├── layout/             # Sidebar, Layout
│       │   ├── ui/                 # Modal, Pagination, StatCard, FormField...
│       │   ├── employees/          # Table, Filters, Form
│       │   └── departments/        # Form
│       ├── context/                # Toast notifications
│       ├── hooks/                  # useDebounce
│       ├── pages/                  # Dashboard, Employees, Departments
│       └── utils/                  # currency and date formatting
└── server/                         # Express backend
    ├── config/                     # env config and database connection
    ├── models/                     # Employee, Department (Mongoose)
    ├── controllers/                # business logic
    ├── routes/                     # REST routes
    ├── utils/                      # validation and error handling
    ├── app.js                      # middleware and route mounting
    └── server.js                   # entry point
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or newer
- A MongoDB database (a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster works)

### 1. Clone and install
```bash
git clone https://github.com/YOUR_USERNAME/workpulse-employee-management.git
cd workpulse-employee-management

npm install                # backend dependencies
cd client && npm install   # frontend dependencies
cd ..
```

### 2. Configure environment variables
Create a `.env` file in the project root and another in `client/` (see the table below). Examples are provided in `.env.example` and `client/.env.example`.

### 3. Run the app
Open two terminals:
```bash
# Terminal 1: backend (http://localhost:5004)
npm run dev

# Terminal 2: frontend (http://localhost:5173)
cd client
npm run dev
```
Open **http://localhost:5173** 🎉

> 💡 **First run tip:** create a department on the *Departments* page, then add employees. Every employee must belong to a department.

---

## 🔐 Environment Variables

| File | Variable | Example | Purpose |
|---|---|---|---|
| `.env` | `PORT` | `5004` | Backend port |
| `.env` | `MONGO_URI` | `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/employeedb` | MongoDB connection string |
| `.env` | `ALLOWED_ORIGINS` | `http://localhost:5173` | Frontend URL(s) allowed by CORS (comma-separated) |
| `client/.env` | `VITE_API_URL` | `http://localhost:5004/api` | Base URL of the backend API |

> 🔒 `.env` files are git-ignored. Never commit real credentials.

---

## 🔌 API Reference

Base URL: `http://localhost:5004/api`

### Departments
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/departments` | Create a department |
| `GET` | `/departments` | List departments with employee counts |
| `PUT` | `/departments/:id` | Update a department |
| `DELETE` | `/departments/:id` | Delete (blocked if it still has employees) |

### Employees
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/employees` | Register an employee |
| `GET` | `/employees` | List with search, filters, sorting and pagination |
| `GET` | `/employees/:id` | Get one employee |
| `PUT` | `/employees/:id` | Update an employee |
| `DELETE` | `/employees/:id` | Delete an employee |

**Query options for `GET /employees`**

| Param | Example | Description |
|---|---|---|
| `search` | `riya` | Matches name, email, employee ID or designation |
| `department` | `<departmentId>` | Filter by department |
| `status` | `active` / `inactive` | Filter by status |
| `designation` | `Developer` | Exact designation (case-insensitive) |
| `minSalary` / `maxSalary` | `30000` | Salary range |
| `sort` | `-salary`, `fullname`, `-joiningDate` | Prefix `-` for descending |
| `page` / `limit` | `2` / `10` | Pagination (limit is capped at 100) |

**Example: create an employee**
```json
POST /api/employees
{
  "employeeId": "EMP-001",
  "fullname": "Riya Sangal",
  "email": "riya@example.com",
  "phone": "8872109654",
  "department": "<departmentId>",
  "designation": "Software Engineer",
  "salary": 50000,
  "joiningDate": "2026-01-10",
  "status": "active"
}
```

**Paginated list response**
```json
{ "data": [ ... ], "page": 1, "limit": 10, "total": 42, "totalPages": 5 }
```

### Reports
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/reports/summary` | Totals, active payroll and average salary |
| `GET` | `/reports/by-department` | Headcount, payroll and average salary per department |
| `GET` | `/reports/recent-joiners?days=30` | Employees who joined recently |
| `GET` | `/reports/export` | Download all employees as a CSV file |

---

## ⚡ Performance Optimizations

- 📇 **Indexes** on `department + status`, `status`, `joiningDate`, `createdAt` and `fullname`, plus unique indexes on `employeeId` and `email`
- 📄 **Server-side pagination** with a hard limit of 100 records per request
- 🪶 **`lean()` queries** that skip Mongoose document overhead on read-heavy endpoints
- 🔀 **Parallel queries**: the list and the total count run together with `Promise.all`
- 🧮 **Aggregation pipelines**: report numbers are computed inside MongoDB, not in Node
- 🗜️ **Gzip compression** on API responses
- ⌨️ **Debounced search** on the frontend, so there is no request per keystroke

---

## 🛡️ Security and Data Integrity

- 🪖 Secure HTTP headers with **Helmet**
- 🌐 **CORS allow-list** taken from `ALLOWED_ORIGINS`
- ✅ Server-side validation on every write (email, phone, dates, salary, ObjectIds)
- 🧼 Regex input is escaped in search queries
- 🔑 Unique employee ID and email, enforced at the database level
- 🏢 A department with employees cannot be deleted, and an employee must belong to an existing department
- 📄 CSV export neutralises spreadsheet formula injection

---

## 🧪 Testing

The API was tested end to end with Postman: CRUD flows, validation failures (400), duplicates (409), missing records (404), filters, pagination, and report numbers checked against hand-calculated values.

---

## 🌍 Deployment

| Part | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

Set `MONGO_URI` and `ALLOWED_ORIGINS` (your frontend URL) on the backend host, and `VITE_API_URL` (your backend URL + `/api`) on the frontend host.

---

## 📚 What I Learned

- Designing a REST API with clear separation: routes, controllers, models and utilities
- Modelling relations in MongoDB with references and `populate`
- Writing aggregation pipelines for real reporting (`$group`, `$lookup`, `$cond`)
- Server-side pagination, indexing and query optimisation
- Building a reusable React component library and structuring a frontend so it stays easy to navigate
- Handling validation errors end to end: from the API response to the right form field

---

## 🗺️ Roadmap

- [ ] Authentication and role-based access (admin / HR / viewer)
- [ ] Charts on the dashboard
- [ ] Soft delete with an archive view
- [ ] Automated API tests
- [ ] Docker setup

---


<div align="center">

If you found this project useful, please consider giving it a ⭐

</div>
