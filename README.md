# 💸 Student Expense Tracker

A sleek, premium, and user-friendly full-stack application designed specifically for students to manage their daily expenses. Track your coffee, travel, and food expenses, view them neatly, and stay on top of your budget!

## ✨ Features
- **Premium User Interface**: Features a beautiful frosted glass (glassmorphism) design with modern typography and mesh gradients.
- **Smart Layout Toggle**: Instantly switch between a mobile-app styled view and a full-screen desktop dashboard grid.
- **Authentication**: Secure user login and registration system.
- **Expense Management**: Add, view, and delete daily expenses categorized by Food, Shopping, Education, Bills, Travel, etc.
- **Real-time Balance**: Automatically calculates your total balance, income, and expenses.
- **Mock Fallback System**: The frontend gracefully falls back to a simulated mode if the backend server is offline, allowing UI testing without a database connection.

## 🛠️ Technology Stack
**Frontend:**
- HTML5
- CSS3 (Vanilla, CSS Variables, Flexbox, CSS Grid)
- JavaScript (Vanilla DOM manipulation, Fetch API)

**Backend:**
- Node.js
- Express.js
- MongoDB (with Mongoose)
- RESTful API architecture

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed on your machine.

### 1. Setup the Backend
1. Open a terminal and navigate to the `backend` directory.
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
   *(The server will start on port 5000 and connect to your local MongoDB instance).*

### 2. Run the Frontend
1. The frontend uses standard web technologies and doesn't require a build step.
2. Simply navigate to the `frontend` directory and double-click `index.html` to open it in your web browser.
3. Log in and start tracking your expenses!

## 📸 Design Philosophy
The goal was to provide a clean, highly accessible, and premium interface that feels professional, engaging, and easy to use for everyday students.
