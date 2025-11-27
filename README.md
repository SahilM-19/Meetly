# Meetly 🤝

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-v18+-green.svg)
![React](https://img.shields.io/badge/react-v18-blue.svg)
![MERN](https://img.shields.io/badge/stack-MERN-informational.svg)

**Meetly** is a sophisticated real-time video conferencing and social platform connecting language learners worldwide. Engineered for low-latency communication, it combines high-performance video streaming with robust social features to foster meaningful connections.

---

## 📑 Table of Contents
- [✨ Key Features](#-key-features)
- [🏗️ System Architecture](#️-system-architecture)
- [📸 Screenshots](#-screenshots)
- [🛠️ Tech Stack & Dependencies](#️-tech-stack--dependencies)
- [⚙️ Environment Variables](#️-environment-variables)
- [🚀 Installation & Setup](#-installation--setup)
- [📡 API Reference](#-api-reference)
- [🔮 Roadmap](#-roadmap)

---

## ✨ Key Features

- **📹 HD Video Conferencing:** Leveraging WebRTC and Stream SDK for adaptive bitrate video calls.
- **💬 Real-time Messaging:** Persistent chat with history, typing indicators, and read receipts.
- **🔐 Secure Authentication:** Stateless JWT authentication using HttpOnly cookies for maximum security against XSS.
- **🌐 Smart Matching:** Recommendation algorithm connecting users based on `native` vs `learning` language profiles.
- **🔔 Interactive Notifications:** Real-time alerts for friend requests and incoming calls using Socket.IO logic.
- **🎨 Modern UI/UX:** Fully responsive, dark-mode enabled interface built with Tailwind CSS.

---

## 🏗️ System Architecture

Meetly operates as a **Monorepo** with a decoupled client-server architecture:

1.  **Frontend (Client):** React SPA (Single Page Application) managed by Vite. Handles state via Zustand and React Query.
2.  **Backend (Server):** Node.js/Express REST API. Handles business logic, database operations, and token generation for the Stream SDK.
3.  **Database:** MongoDB Atlas for persistent user data and friendship graphs.
4.  **Real-time Layer:** Stream.io infrastructure for video/chat signaling and media transport.

---

## 📸 Screenshots

| Landing Page | Video Call Room |
|:---:|:---:|
| ![Landing](https://via.placeholder.com/400x200?text=Landing+Page) | ![Video](https://via.placeholder.com/400x200?text=Video+Call+UI) |

| Chat Interface | Profile Settings |
|:---:|:---:|
| ![Chat](https://via.placeholder.com/400x200?text=Chat+Interface) | ![Profile](https://via.placeholder.com/400x200?text=Profile+Settings) |

*(Note: Screenshots are placeholders. Please update with actual application images)*

---

## 🛠️ Tech Stack & Dependencies

### **Frontend**
* **Framework:** React 18 + Vite
* **Styling:** Tailwind CSS, DaisyUI, PostCSS
* **State Management:** Zustand (Global), TanStack Query (Server State)
* **Routing:** React Router DOM v6
* **Icons:** Lucide React
* **HTTP:** Axios (w/ Interceptors)
* **Real-time:** Stream Chat React, @stream-io/video-react-sdk

### **Backend**
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB + Mongoose ODM
* **Security:** `bcryptjs` (Hashing), `jsonwebtoken` (Auth), `cors`, `cookie-parser`
* **Validation:** Server-side validation

---

## ⚙️ Environment Variables

To run this project, you will need to add the following environment variables to your `.env` files.

**Backend (`backend/.env`):**

```env
PORT=5001
MONGO_URI=mongodb+srv://<your_connection_string>
JWT_SECRET=<complex_random_string>
NODE_ENV=development

# Stream.io Credentials
STREAM_API_KEY=<your_stream_key>
STREAM_API_SECRET=<your_stream_secret>
Frontend (frontend/.env):

Code snippet

VITE_API_URL=http://localhost:5001/api
🚀 Installation & Setup
Clone the Repository

Bash

git clone [https://github.com/your-username/meetly.git](https://github.com/your-username/meetly.git)
cd meetly
Install Dependencies (Root)

Bash

npm install
Install Sub-dependencies

Bash

cd frontend && npm install
cd ../backend && npm install
Run Development Servers

Terminal 1 (Backend):

Bash

cd backend
npm run dev
Terminal 2 (Frontend):

Bash

cd frontend
npm run dev
📡 API Reference
Auth
Method	Endpoint	Description
POST	/api/auth/signup	Register a new user
POST	/api/auth/login	Login user & set cookie
POST	/api/auth/logout	Clear auth cookie
GET	/api/auth/me	Get current user context
POST	/api/auth/onboarding	Complete user profile setup

Export to Sheets

Social
Method	Endpoint	Description
GET	/api/user/friends	List all friends
GET	/api/user/suggestions	Get recommended users
POST	/api/user/friend-request/:id	Send friend request
GET	/api/user/outgoing-friend-requests	View sent requests

Export to Sheets

🔮 Roadmap
[x] Phase 1: Basic Auth & Database Setup

[x] Phase 2: Friend System & Recommendations

[ ] Phase 3: 1-on-1 Video Calling (In Progress)

[ ] Phase 4: Group Calls (Future)

[ ] Phase 5: Screen Sharing & Recording

🤝 Contributing
Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
Distributed under the MIT License. See LICENSE for more information.
