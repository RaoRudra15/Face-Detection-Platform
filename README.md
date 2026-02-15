# 👁️ Face Detection Platform

A full-stack face detection web application built using **React** and **Node.js**, powered by the **Clarifai Face Detection Model**.

The application allows users to submit an image URL and automatically detects faces by drawing bounding boxes around them.  
This project was created to explore how AI APIs can be integrated securely into a real-world web application using a backend server.

---

## ✨ Features

- 📸 Detect faces from image URLs
- 🧠 AI-powered detection using Clarifai
- 🔐 Backend proxy for secure API calls
- ⚡ Fast and simple UI
- 📦 Full-stack architecture

---

## 🛠️ Tech Stack

### 🎨 Frontend
- React
- JavaScript
- HTML / CSS

### ⚙️ Backend
- Node.js
- Express.js
- Clarifai API

---

## 📁 Project Structure

Face-Detection-Platform
├── facerecognition → React frontend
└── facerecognition-api → Node.js backend


---

## ⚙️ Getting Started

### 1️⃣ Clone the repository

git clone https://github.com/RaoRudra15/Face-Detection-Platform.git


---

### 2️⃣ Run Backend Server

cd facerecognition-api
npm install
npm start


---

### 3️⃣ Run Frontend

cd ../facerecognition
npm install
npm start


---

## 🔐 Environment Variables

Create a `.env` file inside the backend folder:

CLARIFAI_API_KEY=your_api_key_here


---

## 🌐 Deployment Idea

Since this project has both frontend and backend:

- Frontend → GitHub Pages / Vercel
- Backend → Render / Railway

---

## 🧠 Why I Built This

I wanted to understand how AI models like Clarifai can be connected to a web application while keeping API keys secure through a backend server.  
This project helped me explore full-stack development, external API integration, and managing asynchronous requests between client and server.

---

## 👨‍💻 Author

**Rao Rudra Pratap**  
GitHub: https://github.com/RaoRudra15
