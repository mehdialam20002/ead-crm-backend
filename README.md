# 📌 Lead Management CRM Backend  
Node.js + Express + MongoDB (Fresher Hiring Assignment)

This backend powers a mini CRM system with user authentication, lead
management, search, filters, sorting, pagination, and analytics.

---

## 🚀 Features
- User Registration & Login (JWT)
- Password hashing with bcrypt
- Protected API routes using middleware
- MongoDB Atlas connection
- 1000 seeded leads (import/manual/route)
- Search, filter, sort, paginate leads
- Dashboard stats:
  - Total leads
  - Converted leads
  - Leads grouped by stage

---

## 🧱 Tech Stack
- Node.js / Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt.js
- CORS Enabled

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repo
```bash
git clone https://github.com/<your-username>/lead-crm-backend.git
cd lead-crm-backend

2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Create .env file
ini
Copy code
MONGO_URI=<your_mongodb_atlas_uri>
JWT_SECRET=supersecret123
PORT=5000
4️⃣ Run locally
bash
Copy code
npm run dev
