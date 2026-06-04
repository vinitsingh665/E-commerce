# E-Commerce Platform

A complete, full-stack E-commerce solution featuring a beautifully crafted React frontend and a robust Node.js backend. 

## 🌟 Features

- **Sleek, Premium UI**: Custom-styled React frontend with a dark-mode aesthetic, smooth micro-animations, and glassmorphism elements.
- **RESTful API Backend**: Built with Express.js and structured with industry-standard MVC patterns.
- **In-Memory Data Store**: The backend currently runs on an in-memory database (bypassing MongoDB) for instant local execution without any setup required.
- **Authentication**: JWT-based secure user registration and login flows.
- **Cart & Order System**: Complete logic for adding products to a cart and checking out to generate orders.

## 🚀 Getting Started

The project is divided into two parts: the backend API and the frontend client.

### 1. Run the Backend
Navigate to the backend directory, install dependencies, and start the development server.
```bash
cd ecommerce-backend
npm install
npm run dev
```
The backend API will run on `http://localhost:5000/api`.

### 2. Run the Frontend
In a new terminal window, navigate to the frontend directory, install dependencies, and start the Vite development server.
```bash
cd ecommerce-frontend
npm install
npm run dev
```
The frontend will be accessible at `http://localhost:5173`.

## 📁 Project Structure
- `ecommerce-backend/`: Node.js, Express, JWT, bcryptjs, custom in-memory data store.
- `ecommerce-frontend/`: React, Vite, React Router, Lucide Icons, Vanilla CSS design system.
