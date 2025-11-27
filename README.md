# Meetly 🤝

A Real-Time Video Calling & Social Platform for Language Learners

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-v18+-green.svg)
![React](https://img.shields.io/badge/react-v18-blue.svg)
![MERN](https://img.shields.io/badge/stack-MERN-informational.svg)

**Meetly** is a real-time video conferencing and social platform built
for language learners across the world.\
It brings together **low-latency video calls**, **smart user matching**,
and a **clean social experience** --- all powered by a MERN architecture
and Stream.io's real-time infrastructure.

------------------------------------------------------------------------

## 📑 Table of Contents

-   [✨ Key Features](#-key-features)
-   [🏗️ System Architecture](#️-system-architecture)
-   [📸 Screenshots](#-screenshots)
-   [🛠️ Tech Stack](#️-tech-stack)
-   [⚙️ Environment Variables](#️-environment-variables)
-   [🚀 Installation & Setup](#-installation--setup)
-   [📡 API Reference](#-api-reference)
-   [🔮 Roadmap](#-roadmap)
-   [🤝 Contributing](#-contributing)
-   [📄 License](#-license)

------------------------------------------------------------------------

## ✨ Key Features

-   **📹 HD Video Calling:** Built using Stream.io Video SDK with
    adaptive bitrate.
-   **💬 Real-time Chat:** Persistent messaging with typing indicators &
    read receipts.
-   **🔐 Secure Authentication:** JWT + HttpOnly cookies to prevent XSS.
-   **🌐 Language-based Matching:** Suggests users based on their
    *native* and *learning* languages.
-   **🔔 Live Notifications:** For friend requests, messages, and
    incoming calls.
-   **👥 Friend System:** Send, receive, accept, and track friend
    requests seamlessly.
-   **🎨 Modern UI:** Fully responsive design using Tailwind CSS and
    DaisyUI.

------------------------------------------------------------------------

## 🏗️ System Architecture

Meetly follows a **monorepo** structure with separate client and server
codebases:

### **Frontend**

-   React (Vite)
-   Zustand for global state
-   React Query for server state
-   Stream Video & Chat SDK

### **Backend**

-   Node.js + Express REST API\
-   JWT-based authentication\
-   Database operations via Mongoose

### **Database**

-   **MongoDB Atlas** for users, friend graphs, and chat metadata.

### **Real-Time Layer**

-   **Stream.io** for signaling, messaging, and video.

------------------------------------------------------------------------

## 📸 Screenshots

  --------------------------------------------------------------------------------------------------------------------------------------
                             Landing Page                                                      Video Call Room
  ------------------------------------------------------------------- ------------------------------------------------------------------
   ![Landing](https://via.placeholder.com/400x200?text=Landing+Page)   ![Video](https://via.placeholder.com/400x200?text=Video+Call+UI)

  --------------------------------------------------------------------------------------------------------------------------------------

  ------------------------------------------------------------------------------------------------------------------------------------------
                            Chat Interface                                                      Profile Settings
  ------------------------------------------------------------------ -----------------------------------------------------------------------
   ![Chat](https://via.placeholder.com/400x200?text=Chat+Interface)   ![Profile](https://via.placeholder.com/400x200?text=Profile+Settings)

  ------------------------------------------------------------------------------------------------------------------------------------------

> *Replace placeholders with your actual screenshots.*

------------------------------------------------------------------------

## 🛠️ Tech Stack

### **Frontend**

-   **React 18**
-   **Vite**
-   **Tailwind CSS + DaisyUI**
-   **Zustand**
-   **TanStack Query**
-   **Axios**
-   **Stream Chat & Video SDK**

### **Backend**

-   **Node.js**
-   **Express**
-   **MongoDB + Mongoose**
-   **bcryptjs**
-   **jsonwebtoken**
-   **cookie-parser**
-   **cors**

------------------------------------------------------------------------

## ⚙️ Environment Variables

### **Backend (`backend/.env`)**

``` env
PORT=5001
MONGO_URI=mongodb+srv://<your_connection_string>
JWT_SECRET=<complex_random_string>
NODE_ENV=development

# Stream.io Credentials
STREAM_API_KEY=<your_stream_key>
STREAM_API_SECRET=<your_stream_secret>
```

### **Frontend (`frontend/.env`)**

``` env
VITE_API_URL=http://localhost:5001/api
VITE_STREAM_API_KEY=<your_stream_key>
```

------------------------------------------------------------------------

## 🚀 Installation & Setup

### **1. Clone the Repository**

``` bash
git clone https://github.com/your-username/meetly.git
cd meetly
```

### **2. Install Root Dependencies**

``` bash
npm install
```

### **3. Install Client & Server Dependencies**

``` bash
cd frontend && npm install
cd ../backend && npm install
```

### **4. Start Development Servers**

**Backend**

``` bash
cd backend
npm run dev
```

**Frontend**

``` bash
cd frontend
npm run dev
```

------------------------------------------------------------------------

## 📡 API Reference

### **Auth Routes**

  Method   Endpoint                 Description
  -------- ------------------------ -----------------------------
  POST     `/api/auth/signup`       Register a new account
  POST     `/api/auth/login`        Login & set HttpOnly cookie
  POST     `/api/auth/logout`       Logout
  GET      `/api/auth/me`           Get current user
  POST     `/api/auth/onboarding`   Complete onboarding details

------------------------------------------------------------------------

### **Social / Friends**

  Method   Endpoint                               Description
  -------- -------------------------------------- ------------------------
  GET      `/api/user/friends`                    Fetch friend list
  GET      `/api/user/suggestions`                Smart user suggestions
  POST     `/api/user/friend-request/:id`         Send friend request
  GET      `/api/user/outgoing-friend-requests`   View sent requests

------------------------------------------------------------------------

## 🔮 Roadmap

-   [x] Phase 1 --- Authentication\
-   [x] Phase 2 --- Friend System + Recommendations\
-   [ ] Phase 3 --- 1-on-1 Video Calling *(In Progress)*\
-   [ ] Phase 4 --- Group Calls\
-   [ ] Phase 5 --- Screen Sharing & Recording\
-   [ ] Phase 6 --- Activity Feed & Status Indicators

------------------------------------------------------------------------

## 🤝 Contributing

Contributions are welcome!\
To contribute:

1.  Fork the repo\

2.  Create a branch:

    ``` bash
    git checkout -b feature/YourFeature
    ```

3.  Commit changes:

    ``` bash
    git commit -m "Add YourFeature"
    ```

4.  Push & open a PR.

------------------------------------------------------------------------

## 📄 License

Distributed under the **MIT License**.\
See `LICENSE` for details.
