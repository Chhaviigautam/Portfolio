# 🚀 Full-Stack Developer Portfolio

A professional, dynamic, and fully responsive developer portfolio website. This project is built as a monorepo consisting of a **Next.js frontend** and a **Node.js/Express backend** connected to a **MongoDB database**.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Radix UI](https://www.radix-ui.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** Lucide React & React Icons

### Backend & Database
- **Runtime Environment:** [Node.js](https://nodejs.org/)
- **Web Framework:** [Express.js](https://expressjs.com/)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Object Modeling:** [Mongoose](https://mongoosejs.com/)

---

## ✨ Features

- **Dynamic Content:** Projects, skills, experience, and achievements are fetched dynamically from MongoDB.
- **Modern UI/UX:** Sleek dark-mode aesthetic with interactive hover effects and smooth animations.
- **Responsive Layout:** Optimized for all screen sizes (mobile, tablet, desktop).
- **API Rate Limiting:** Backend is secured with rate limiting to prevent abuse.
- **Easy Deployment:** Separated concerns allow independent deployment of the frontend (Vercel) and backend (Render/Railway).

---

## 📂 Project Structure

```text
├── backend/          # Express API server, Database schemas, and Seed scripts
└── frontend/         # Next.js UI application with styling and assets
```

---

## ⚙️ Local Development Setup

### Prerequisites
- Node.js installed on your machine.
- A running MongoDB instance (or MongoDB Atlas connection URI).

### 1. Set Up the Backend
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   CLIENT_ORIGIN=http://localhost:3000
   ```
4. Seed the database with initial sample data (optional):
   ```bash
   npm run seed
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```

### 2. Set Up the Frontend
1. Navigate to the `frontend` folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory:
   ```env
   BACKEND_API_URL=http://localhost:5000
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deployment

### Backend Deployment (Render)
1. Deploy the `/backend` subdirectory to **Render** as a **Web Service**.
2. Add your `MONGODB_URI` and `CLIENT_ORIGIN` environment variables.

### Frontend Deployment (Vercel)
1. Import the repository into **Vercel**.
2. Set the Root Directory to `frontend`.
3. Add the environment variable `BACKEND_API_URL` pointing to your deployed backend.
