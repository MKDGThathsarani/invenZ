# 🌿 InvenZ — Smart Inventory Management System

> A modern, full-stack inventory management system built for Sri Lankan businesses. Track products, manage suppliers, handle purchase & sales orders, and monitor stock levels with real-time alerts.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

---

## 📖 About

**InvenZ** is an all-in-one inventory management solution designed specifically for small and medium businesses in Sri Lanka. It helps business owners move away from manual spreadsheets and paper records into a clean, digital inventory hub with real-time insights.

### Key Highlights

- 🇱🇰 **Localized for Sri Lanka** — LKR (Rs.) currency, local supplier details, Sri Lankan business context
- 📱 **Responsive UI** — Works seamlessly on desktop, tablet, and mobile
- 🔐 **Secure Authentication** — JWT-based login with role-based access control
- ⚡ **Real-time Stock Tracking** — Instant low-stock and out-of-stock alerts
- 🎨 **Modern Design** — Clean Forest & Gold theme with intuitive navigation

---

## ✨ Features

| Module | Description | Status |
|---|---|---|
| 📊 **Dashboard** | Overview statistics, KPIs, quick actions, low stock alerts | ✅ Complete |
| 🔐 **Authentication** | Register, Login, JWT-based session, Role-based access (Admin / Staff) | ✅ Complete |
| 📦 **Products** | CRUD operations, search, category filter, stock levels, pricing | ✅ Complete |
| 🏷️ **Categories** | Category management with product counts | ✅ Complete |
| 🏢 **Suppliers** | Supplier management with contact details and ratings | ✅ Complete |
| 📈 **Stock** | Real-time stock overview, low/out-of-stock tracking, stock updates | ✅ Complete |
| 🛒 **Orders** | Purchase Orders & Sales Orders with line items | ✅ Complete |
| 📋 **Reports** | Sales, Stock, Supplier & Profit reports (date range filtering) | 🟡 In Progress |
| 📉 **Charts & Analytics** | Sales trend, category distribution, stock status visualizations | 🟡 In Progress |
| ⚙️ **Settings** | Profile, Password & Preferences management | ✅ Complete |

> **Note:** Reports and Charts modules are actively being enhanced with live database-driven data.

---

## 🛠️ Tech Stack

### Frontend
- **React 19** — Modern UI library
- **Vite** — Fast build tool & dev server
- **React Router** — Client-side routing
- **Chart.js / Recharts** — Data visualizations
- **CSS3** — Custom responsive styling

### Backend
- **Node.js** — JavaScript runtime
- **Express.js** — REST API framework
- **MySQL 8** — Relational database (mysql2/promise)
- **JWT (jsonwebtoken)** — Stateless authentication
- **bcryptjs** — Password hashing
- **express-validator** — Input validation
- **Helmet** — Security headers
- **CORS** — Cross-origin resource sharing
- **Morgan** — HTTP request logging
- **dotenv** — Environment configuration

---

## 🏗️ Architecture

<pre>
┌─────────────────────────────────────────────────────┐
│                   User (Browser)                    │
│              http://localhost:5173                  │
└──────────────────────┬──────────────────────────────┘
                       │ fetch() / REST API
                       ▼
┌─────────────────────────────────────────────────────┐
│              React Frontend (Vite)                  │
│         - Components, Context, Services             │
└──────────────────────┬──────────────────────────────┘
                       │ HTTP Requests (JWT in header)
                       ▼
┌─────────────────────────────────────────────────────┐
│            Express Backend (Node.js)                │
│          http://localhost:5000/api                  │
│   Routes → Controllers → Models → MySQL             │
└──────────────────────┬──────────────────────────────┘
                       │ mysql2/promise
                       ▼
┌─────────────────────────────────────────────────────┐
│              MySQL Database (3306)                  │
│                   invenz_db                         │
└─────────────────────────────────────────────────────┘
</pre>

---

## 📁 Project Structure

<pre>
invenZ/
├── invenZ/                        # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   │   ├── products/
│   │   │   ├── orders/
│   │   │   └── ...
│   │   ├── pages/                 # Route pages
│   │   ├── context/               # Auth & Data contexts
│   │   ├── services/              # API service layer
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── invenz-backend/                # Backend (Express + MySQL)
│   ├── src/
│   │   ├── config/                # Database configuration
│   │   ├── controllers/           # Route logic
│   │   ├── middleware/            # Auth, error handling
│   │   ├── models/                # Database models
│   │   └── routes/                # API endpoints
│   ├── server.js
│   ├── database.sql               # Database schema
│   ├── package.json
│   └── .env.example
│
├── .gitignore
├── README.md
├── PROJECT_PROPOSAL.md
└── PROJECT_STATUS_REPORT.md
</pre>

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ ([download](https://nodejs.org/))
- **MySQL** 8.0+ ([download](https://dev.mysql.com/downloads/))
- **npm** or **yarn**
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/MKDGThathsarani/invenZ.git
cd invenZ
```

### 2. Setup the Database

Open MySQL Workbench or MySQL CLI:

```sql
CREATE DATABASE invenz_db;
USE invenz_db;
```

Then import the schema:

```bash
mysql -u root -p invenz_db < invenz-backend/database.sql
```

### 3. Setup the Backend

```bash
cd invenz-backend
npm install
```

Create a `.env` file in `invenz-backend/`:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=invenz_db

JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

Expected output:

```text
✅ Database connected successfully
🚀 Server running on port 5000
📍 http://localhost:5000
```

### 4. Setup the Frontend

Open a **new terminal**:

```bash
cd invenZ
npm install
npm run dev
```

Expected output:

```text
VITE ready in ... ms
➜ Local: http://localhost:5173/
```

### 5. Access the Application

Open your browser and go to:

```text
http://localhost:5173
```

Register a new account or log in with your credentials.

---

## 🔐 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `your_password` |
| `DB_NAME` | Database name | `invenz_db` |
| `JWT_SECRET` | Secret key for JWT signing | `random_64_char_string` |
| `JWT_EXPIRE` | Token expiry duration | `7d` |
| `CLIENT_URL` | Frontend origin (CORS) | `http://localhost:5173` |

> ⚠️ **Never commit your `.env` file to GitHub.** Use `.env.example` as a template.

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | Login & receive JWT |
| `GET` | `/api/auth/me` | Get current user (protected) |

### Products

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | List all products |
| `GET` | `/api/products/:id` | Get product by ID |
| `POST` | `/api/products` | Create product |
| `PUT` | `/api/products/:id` | Update product |
| `DELETE` | `/api/products/:id` | Delete product |

### Stock

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/stock/low-stock` | Get low-stock items |
| `GET` | `/api/stock/out-of-stock` | Get out-of-stock items |
| `PUT` | `/api/stock/:id` | Update stock quantity |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server status check |

---

## 🎨 Color Theme

### Forest & Gold Theme

| Color | Hex Code | Usage |
|---|---|---|
| 🌲 Dark Green | `#1B5E20` | Primary |
| 🌿 Medium Green | `#2E7D32` | Secondary |
| 🍃 Bright Green | `#4CAF50` | Accent |
| ⚠️ Orange | `#FF9800` | Warning |
| 🔴 Red | `#F44336` | Danger |
| ⚪ Light Gray | `#F5F5F5` | Background |
| ⚫ Dark | `#1A1A1A` | Text |

---

## 🗺️ Roadmap

### Completed ✅
- [x] Database schema design (users, products, categories, suppliers)
- [x] JWT authentication & role-based access control
- [x] Products, Categories, Suppliers CRUD
- [x] Stock management & alerts
- [x] Purchase & Sales Orders
- [x] Responsive dashboard UI

### In Progress 🟡
- [ ] Live database-driven Reports & Charts
- [ ] Stock movements & audit trail
- [ ] Advanced order status workflow

### Planned 🔮
- [ ] **Progressive Web App (PWA)** — offline support, installable, push notifications
- [ ] Barcode / QR scanner for products
- [ ] Email & browser push notifications for low stock
- [ ] PDF/Excel export for reports
- [ ] Multi-warehouse support
- [ ] Dark mode toggle
- [ ] Multi-language support (Sinhala / Tamil / English)
- [ ] Automated tests (Jest + Supertest)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/MKDGThathsarani/invenZ/issues).

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is developed as an academic project. All rights reserved.

---

## 👩‍💻 Author

**MKDG Thathsarani**

- GitHub: [@MKDGThathsarani](https://github.com/MKDGThathsarani)
- Project Link: [https://github.com/MKDGThathsarani/invenZ](https://github.com/MKDGThathsarani/invenZ)

---

<div align="center">

**🌿 InvenZ — Smart Inventory Management for Sri Lankan Businesses 🇱🇰**

If you found this project helpful, please consider giving it a ⭐!

</div>
