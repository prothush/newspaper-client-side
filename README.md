# 📰 The National Times - FullStack Newspaper Website

Welcome to **The National Times**, a modern, feature-rich fullstack Newspaper web application built with the MERN stack (MongoDB, Express, React, Node.js), Firebase Authentication, and more. This project aims to provide a seamless experience for both readers and publishers, including subscription-based premium content, article management, admin controls, and more.

## 🔐 Admin Access

- **Admin Email:** `prothushmashreky@gmail.com`
- **Admin Password:** `Abc@123456`

## 🌐 Live Site

- **Frontend:** [https://thenationaltimes.netlify.app/](https://thenationaltimes.netlify.app/)


---

## 🚀 Features

1. 🔐 **Email/Password & Google Authentication** — Secure login with Firebase auth + JWT-based backend protection.
2. 🏠 **Home Page with Trending Slider** — Shows 6 trending articles dynamically based on view count.
3. 📊 **Statistics Section** — Real-time user and subscription stats using `react-countup`.
4. 📝 **Article Publishing** — Normal users can post 1 article; Premium users get unlimited publishing.
5. 📚 **All Articles Page** — Full-text search, filter by tag or publisher, with protected premium content.
6. 📈 **Admin Dashboard** — Role-based access with dynamic charts using `react-google-charts`.
7. 🧾 **Subscription System** — Multiple plans, payment simulation, and automatic role downgrade after expiry.
8. 🎯 **Premium Articles Page** — Separate section for premium users showing exclusive content.
9. 💡 **Home Page Modal** — Timed modal prompts subscription offers using `setTimeout`.
10. ✅ **Real-time Toast Alerts** — CRUD operations, login/logout, and updates show beautiful toasts via `react-toastify`.

---

## 📚 Pages Overview

### 🧑‍💻 Public Routes:
- `/` Home (Trending, Stats, Publishers, Plans, etc.)
- `/login`, `/register`
- `/articles` All approved articles
- `/article/:id` (If not premium or logged in, details are restricted)
- `*` 404 Not Found page

### 🔒 Private Routes:
- `/add-article` — Add article (1 for normal, ∞ for premium)
- `/subscription` — Choose and pay for a premium plan
- `/my-profile` — View/update profile info
- `/my-articles` — Manage own articles (edit, delete, see status)
- `/premium-articles` — View all premium-only articles

### 🛠 Admin Only:
- `/dashboard`
- `/dashboard/all-users` — Make users admin
- `/dashboard/all-articles` — Approve, decline (with reason), promote to premium
- `/dashboard/add-publisher` — Add article publishers

---

## 🧪 Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS + DaisyUI
- TanStack React Query
- Firebase Auth
- React Hook Form + Yup
- React Toastify
- React CountUp
- React Google Charts

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT for secure auth
- Dotenv for secret config

---

## 🛡️ Special Features

- ✅ JWT Auth for all private routes — no redirect on reload!
- ✅ Uses `tanstack/react-query` for all `GET` data fetching
- ✅ Image Uploads handled via **imgbb**
- ✅ All sensitive credentials hidden via `.env` variables
- ✅ Responsive on all screens (mobile, tablet, desktop)
- ✅ Admin Pie, Bar, and Line Charts using Google Charts
- ✅ Pagination on Admin pages (Users & Articles)
- ✅ Detailed error messages during Registration/Login
- ✅ Realtime role checks (Normal ↔ Premium with subscription expiry logic)

---

## 🎯 Deployment Info

- Frontend hosted on **Netlify**
- Backend hosted on **Vercel**
- MongoDB database hosted on **MongoDB Atlas**