# 🗨️ Mini Real-time Chat App

A simple **real-time chat** application built with **Node.js**, **Express**, **Socket.io**, **MongoDB**, and **Vite (React)**.  
Supports **multiple users**, **private rooms**, **message history**, **typing indicators**, and **unread message count**.  

---

## 📌 Tech Stack

### **Backend**
- Node.js (ES Modules)
- Express
- Socket.io (real-time communication)
- MongoDB + Mongoose (data storage)
- dotenv (environment configuration)

### **Frontend**
- React (with Vite for development/build)
- Socket.io Client
- Tailwind CSS for styling

---

## ✨ Features   
✅ Private chat rooms  
✅ Typing indicator for active users  
✅ Message history from MongoDB  
✅ Unread message count  
✅ Simple and responsive UI  

---

## 📂 Project Structure

```
chat-app/
│
├── backend/
│ ├── db/
│ └── connectionDb.js # Database connection configuration
│
├── models/
│ └── messageModel.js # Mongoose schema/model for chat messages
│
├── node_modules/ # Installed npm dependencies
│
├── routers/
│ └── messageRouter.js # Express router for message-related routes
│
├── socketIo/
│ └── socketIo.js # Socket.io event handling (real-time communication)
│
├── .env # Environment variables
├── .gitignore # Git ignore rules
├── app.js # Main Express app setup
├── package.json # Project dependencies and scripts
├── package-lock.json # Dependency lock file            # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx      # Main React component
│   │   ├── components/  # Chat UI components
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── package.json
│   └── .env             # Frontend environment variables
│
└── README.md
```

---

## ⚙️ Backend Setup (Node.js + Express + Socket.io + MongoDB)

1️⃣ **Clone the repo & install dependencies**
```bash
git clone https://github.com/yourusername/chat-app.git
cd backend
npm install
```

2️⃣ **Configure environment variables** (`backend/.env`)
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/chat
CORS_ORIGIN=http://localhost:5173
```

3️⃣ **Run MongoDB locally** (if using Docker)
```bash
docker run -d --name mongo -p 27017:27017 mongo
```

4️⃣ **Start backend server**
```bash
npm run dev
```
or  
```bash
node app.js
```

---

## 🎨 Frontend Setup (React + Vite)

1️⃣ **Go to frontend folder & install dependencies**
```bash
cd frontend
npm install
```

2️⃣ **Configure environment variables** (`frontend/.env`)
```
VITE_BACKEND_URL=http://localhost:3000
```

3️⃣ **Run Vite dev server**
```bash
npm run dev
```

4️⃣ Open in browser → **http://localhost:5173**

---

## 🛠️ Build Commands  

### Backend
```bash
# Run in development mode
npm run dev

# Run in production mode
node server.mjs
```

### Frontend
```bash
# Build frontend
npm run build

# Preview production build
npm run preview
```

---

## 📡 API Endpoints  
### **POST** `/send`  
Send a message to a room.  
```json
{
  "room": "room1",
  "sender": "Alice",
  "text": "Hello"
}
```

### **GET** `/history/:room`  
Fetch all messages for a given room.  

---

## 🔌 Socket.io Events  

| Event       | Direction | Payload Example | Description |
|-------------|-----------|-----------------|-------------|
| `join`      | client → server | `room1` | Join a chat room |
| `message`   | server → client | `{ room, sender, text }` | Broadcasts a message to room |
| `typing`    | client ↔ server | `(room, username)` | Shows typing indicator to others |

---

## 🛡️ .gitignore  
```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
build/
coverage/
.DS_Store
.vscode/
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
