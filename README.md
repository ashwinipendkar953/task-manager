---

# 📘 FRONTEND — `README.md`

```md
# Collaborative Task Manager – Frontend

A responsive, production-ready frontend for a collaborative task management application built with React, TypeScript, Tailwind CSS, React Query, and Socket.io.

---

## 🚀 Tech Stack

- **Framework:** React (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Query
- **Forms:** React Hook Form + Zod
- **Real-Time:** Socket.io Client
- **Deployment:** Vercel / Netlify

---

## 🧠 Application Structure

src/
├── api/ # API calls
├── components/ # Reusable UI components
├── hooks/ # Custom hooks (auth, socket)
├── pages/ # Route pages
├── lib/ # Axios & React Query setup
├── types/ # TypeScript types

This structure ensures **clean separation**, readability, and scalability.

---

## 🔐 Authentication Flow

- Login & Register forms built with React Hook Form
- JWT handled via **HttpOnly cookies**
- Axios configured with `withCredentials: true`
- No tokens stored in localStorage (secure by default)

---

## 📋 Dashboard Features

### Views

- Tasks assigned to current user
- Tasks created by current user
- Overdue tasks (based on due date)

### Capabilities

- Create, update, delete tasks
- Filter by status & priority
- Sort by due date
- Real-time updates without refresh

---

## 🔄 Real-Time Updates (Socket.io)

### Implementation

- On login, frontend connects to socket server
- User joins a room using their userId
- Listens to:
  - `task:assigned`
  - `task:updated`

This enables **instant collaboration** across users.

---

## 🎨 UI & UX

- Fully responsive (mobile-first)
- Clean layout with:
  - Sidebar
  - Header
  - Task table
  - Loader & empty states
- Tailwind CSS utility-first styling
- Skeleton loaders for data fetching

---

## ⚙️ Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
```
