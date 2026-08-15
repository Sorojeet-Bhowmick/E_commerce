# E-Commerce Platform

A full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS.

## Features

- **User Authentication**: Secure signup and login using JWT and bcrypt.
- **Product Catalog**: Browse and view detailed product information.
- **Shopping Cart**: Add, remove, and update quantities of items in the cart.
- **Order Management**: Checkout and view order history.
- **Admin Dashboard**: Manage product listings (add, edit, delete).
- **Responsive Design**: fully responsive frontend optimized for mobile and desktop viewing.

## Tech Stack

### Frontend
- **React.js (v19)**: User interface library
- **Vite**: Frontend build tool
- **Tailwind CSS (v4)**: Utility-first CSS framework for styling
- **React Router**: Client-side routing
- **Axios**: HTTP client for API requests

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js (v5)**: Web framework for Node.js
- **MongoDB & Mongoose**: NoSQL database and object data modeling (ODM)
- **JWT**: JSON Web Tokens for authentication
- **Bcrypt.js**: Password hashing

## Prerequisites

- Node.js installed on your machine
- MongoDB instance running locally or via MongoDB Atlas

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Sorojeet-Bhowmick/E_commerce.git
cd E_commerce
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal window, navigate to the frontend directory, and install dependencies:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

## Running the Application

Once both the backend and frontend servers are running, open your browser and navigate to `http://localhost:5173` to view the application. The backend API will be running on `http://localhost:5000`.
