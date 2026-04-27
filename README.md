# ⚡ RevUp Bike Service Center

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application for a motorcycle service center.

---

## 🗂️ Project Structure

```
bike-service-center/
├── server/                  # Express + MongoDB backend
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── middleware/          # Auth middleware
│   ├── server.js            # Entry point
│   ├── seed-admin.js        # Admin user seeder
│   └── .env.example         # Environment template
│
├── client/                  # React frontend
│   ├── public/
│   └── src/
│       ├── components/      # Navbar, Footer, ServiceCard
│       ├── context/         # AuthContext
│       └── pages/           # Home, Services, BookService, etc.
│
└── package.json             # Root with concurrently scripts
```

---

## ✅ Prerequisites

Make sure these are installed on your machine:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| npm | v9+ | (comes with Node) |
| MongoDB | v6+ | https://www.mongodb.com/try/download/community |
| Git | any | https://git-scm.com |

---

## 🚀 How to Run (Step-by-Step)

### Step 1 — Start MongoDB

**Windows:**
```bash
# If installed as a service, it may already be running.
# Otherwise open Command Prompt as Admin and run:
net start MongoDB
```

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

Verify MongoDB is running:
```bash
mongosh
# You should see the MongoDB shell. Type `exit` to quit.
```

---

### Step 2 — Set Up Environment Variables

```bash
cd bike-service-center/server
cp .env.example .env
```

Open `server/.env` and update if needed (defaults work for local dev):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/bikeservice
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

---

### Step 3 — Install All Dependencies

From the **root** `bike-service-center/` folder:

```bash
# Install root dependencies (concurrently)
npm install

# Install server dependencies
cd server && npm install && cd ..

# Install client dependencies
cd client && npm install && cd ..
```

Or use the shortcut:
```bash
npm run install-all
```

---

### Step 4 — Seed the Admin User

```bash
cd server
node seed-admin.js
cd ..
```

This creates an admin account:
- **Email:** `admin@revup.com`
- **Password:** `admin123`

> The 6 default services (Basic, Standard, Premium, Tyre Replacement, Engine Repair, Custom Mods) are seeded **automatically** when the server starts for the first time.

---

### Step 5 — Run the App

From the **root** folder, run both server and client simultaneously:

```bash
npm run dev
```

This starts:
- 🔵 **Backend** → http://localhost:5000
- 🟢 **Frontend** → http://localhost:3000

Your browser should open automatically at **http://localhost:3000**.

---

## 🔐 Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@revup.com | admin123 |
| Customer | Register on site | your choice |

---

## 🌐 Pages & Features

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero, stats, services preview, reviews |
| Services | `/services` | All services with category filter |
| Book Service | `/book/:id` | Date/time slot booking form |
| My Bookings | `/my-bookings` | View & cancel your bookings |
| Contact | `/contact` | Contact form |
| Login | `/login` | JWT authentication |
| Register | `/register` | New user registration |
| Admin | `/admin` | Dashboard with bookings, messages, services |

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get profile (auth) |
| PUT | `/api/auth/profile` | Update profile (auth) |

### Services
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | Get all services |
| GET | `/api/services/:id` | Get one service |
| POST | `/api/services` | Create service (admin) |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking (auth) |
| GET | `/api/bookings/my` | My bookings (auth) |
| GET | `/api/bookings` | All bookings (admin) |
| PUT | `/api/bookings/:id/status` | Update status (admin) |
| PUT | `/api/bookings/:id/cancel` | Cancel booking (auth) |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews` | Get all approved reviews |
| POST | `/api/reviews` | Submit review (auth) |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | Get all messages (admin) |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Custom CSS with CSS Variables |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Dev Tools | nodemon, concurrently |
| Toasts | react-hot-toast |

---

## 📦 Build for Production

```bash
# Build the React frontend
cd client && npm run build

# The build/ folder can be served by Express in production
# Update server.js to serve static files from client/build/
```

---

## ❓ Troubleshooting

**MongoDB connection error:**
- Make sure MongoDB is running (`mongosh` to test)
- Check `MONGO_URI` in `server/.env`

**Port already in use:**
- Change `PORT` in `.env` for the backend
- React dev server uses port 3000 by default

**Module not found:**
- Run `npm install` in both `/server` and `/client` folders

**Admin route shows "Access Denied":**
- Make sure you logged in with `admin@revup.com`
- Run the seed script: `node server/seed-admin.js`

---

## 📄 License

MIT — Free to use and modify.

Built with ❤️ Atharva Kapade
