# 🎉 Event Management System (EMS)

### A Full-Stack Web Application for Seamless Event Management

\<p align="center">
&#x20; \<strong>Plan. Manage. Register. Experience.\</strong>
\</p>

\<p align="center">   A web-based Event Management System designed to simplify event creation, student registrations, and administrative operations through an integrated full-stack application. \</p>

\<p align="center">   ![React]\([https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge\&logo=react\&logoColor=black))   ![Node.js]\([https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white))   ![Express]\([https://img.shields.io/badge/Framework-Express-black?style=for-the-badge&logo=express](https://img.shields.io/badge/Framework-Express-black?style=for-the-badge\&logo=express))   ![MongoDB]\([https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)) \</p>

---

## 📌 Overview

The **Event Management System (EMS)** is a full-stack web application developed to streamline the process of organizing and managing college events.

The application provides separate functionalities for administrators and students. Administrators can create, update, and delete events, manage student registrations, and approve or reject participation requests. Students can explore available events and register for their preferred events through a simple interface.

The system uses **React.js** for the frontend, **Node.js and Express.js** for backend development, and **MongoDB** for database management.

## ✨ Key Features

### 👨‍💼 Admin Module

- 🔐 Admin login authentication.
- ➕ Create and publish new events.
- 📝 Edit existing event information.
- 🗑️ Delete events.
- 📋 View student registration details.
- ✅ Approve student registrations.
- ❌ Reject student registrations.

### 🎓 Student Module

- 🏠 Explore available events.
- 📅 View event dates and venues.
- 📖 Read event descriptions.
- 📝 Register for selected events.
- 📩 Receive registration success or error feedback.

### ⚙️ System Features

- 🔗 React frontend integrated with Express REST APIs.
- 🗄️ MongoDB database integration.
- 🔄 Real-time API communication between frontend and backend.
- ✔️ Input validation and error handling.
- 📱 Simple and user-friendly interface.

---

## 🛠️ Technology Stack

| Technology   | Purpose                           |
| ------------ | --------------------------------- |
| React.js     | Frontend development              |
| JavaScript   | Application logic                 |
| HTML5        | Web page structure                |
| CSS3         | Styling and layout                |
| Node.js      | Backend runtime                   |
| Express.js   | REST API development              |
| MongoDB      | Database management               |
| Mongoose     | MongoDB object modeling           |
| Axios        | HTTP requests and API integration |
| React Router | Frontend navigation               |
| Git & GitHub | Version control                   |

---

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
        ┌──────────────────────────┐
        │       React Frontend     │
        │                          │
        │  Admin Dashboard         │
        │  Event Management        │
        │  Student Registration    │
        │  Registration Management │
        └────────────┬─────────────┘
                     │
                     │ Axios HTTP Requests
                     ▼
        ┌──────────────────────────┐
        │    Express.js Backend    │
        │                          │
        │       REST APIs          │
        │                          │
        │  Event Routes            │
        │  Registration Routes     │
        │  Admin Routes            │
        └────────────┬─────────────┘
                     │
                     │ Mongoose
                     ▼
        ┌──────────────────────────┐
        │       MongoDB            │
        │                          │
        │    Events Collection     │
        │    Registrations         │
        └──────────────────────────┘
```

---

## 📂 Project Structure

```text
Event-Management-System/
│
├── EMS-main/                  # React Frontend
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── EventCard.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── AdminLogin.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── AddEvent.js
│   │   │   ├── StudentRegistration.js
│   │   │   └── RegistrationList.js
│   │   │
│   │   ├── api.js
│   │   ├── App.js
│   │   └── App.css
│   │
│   └── package.json
│
├── backend/                   # Node.js Backend
│   │
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   │
│   ├── routes/
│   │   ├── eventRoutes.js
│   │   ├── registrationRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── .env                   # Environment configuration
│   ├── db.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run the project locally.

### 1️⃣ Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [MongoDB Compass](https://www.mongodb.com/products/tools/compass) (Optional)
- [Git](https://git-scm.com/)

### 2️⃣ Clone the Repository

```bash
git clone https://github.com/deepalakshmi-ssr/Event-Management-System.git
```

Navigate into the project directory:

```bash
cd Event-Management-System
```

### 3️⃣ Configure the Backend

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ems
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

Start the backend server:

```bash
npm start
```

The backend will run at:

`http://localhost:5000`

### 4️⃣ Configure the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd EMS-main
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will run at:

`http://localhost:3000`

### 5️⃣ Access the Application

Open your browser and visit:

[**http://localhost:3000**](http://localhost:3000)

Make sure MongoDB is running before starting the backend.

---

## 🔌 Backend API Endpoints

The backend provides REST APIs for event management, student registration, and admin login.

### 📅 Event APIs

| Method | Endpoint          | Description         |
| ------ | ----------------- | ------------------- |
| GET    | `/api/events`     | Retrieve all events |
| POST   | `/api/events`     | Create a new event  |
| PUT    | `/api/events/:id` | Update an event     |
| DELETE | `/api/events/:id` | Delete an event     |

### 🎓 Registration APIs

| Method | Endpoint                            | Description                         |
| ------ | ----------------------------------- | ----------------------------------- |
| POST   | `/api/registrations`                | Register a student                  |
| GET    | `/api/registrations`                | Retrieve all registrations          |
| GET    | `/api/registrations/event/:eventId` | Retrieve registrations for an event |
| PUT    | `/api/registrations/:id/status`     | Update registration status          |
| DELETE | `/api/registrations/:id`            | Delete a registration               |

### 🔐 Admin API

| Method | Endpoint           | Description                |
| ------ | ------------------ | -------------------------- |
| POST   | `/api/admin/login` | Validate admin credentials |

---

## 🔄 Application Workflow

1. The administrator logs into the system.
2. The administrator creates and manages events.
3. Event information is stored in MongoDB.
4. Students browse the available events.
5. Students select an event and submit their registration.
6. Registration information is saved in MongoDB.
7. The administrator views the submitted registrations.
8. The administrator approves or rejects registration requests.

---

## 🧪 Testing & Validation

The following core functionalities were tested during development:

- [x] Frontend application startup.
- [x] Backend server startup.
- [x] MongoDB connection.
- [x] Event creation.
- [x] Event retrieval.
- [x] Event updation.
- [x] Event deletion.
- [x] Admin login validation.
- [x] Student registration.
- [x] Registration retrieval.
- [x] Registration approval.
- [x] Registration rejection.
- [x] Frontend-backend integration.
- [x] Production build compilation.

**Production Build Command:**

```bash
npm run build
```

---

## 🔒 Security Note

This project uses environment variables for database configuration and administrator credentials.

The current admin login implementation performs credential validation but does not include JWT/session authentication or protected backend routes. Additional security mechanisms are recommended before production deployment.

Never commit your `.env` file or expose actual credentials in a public repository.

---

## 🎯 Project Objectives

- To understand full-stack web application development.
- To implement RESTful APIs using Node.js and Express.js.
- To integrate a React frontend with a backend server.
- To perform database operations using MongoDB.
- To understand CRUD operations in a real-world application.
- To develop practical skills in API integration and application testing.

---

## 🚀 Future Enhancements

- 🔐 JWT-based authentication and role-based access control.
- 📧 Automated email notifications for registrations.
- 📊 Admin analytics dashboard.
- 🔍 Event search and filtering.
- 📱 Responsive mobile-first improvements.
- 📅 Event capacity and seat management.
- 📄 Downloadable registration reports.
- ☁️ Cloud deployment.

---

## 👩‍💻 Developer

**Deepalakshmi Sakthi Sabari Raman**

Engineering Student | Full-Stack Developer

\<p>
&#x20; \<a href="[https://github.com/deepalakshmi-ssr](https://github.com/deepalakshmi-ssr)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge\&logo=github)" alt="GitHub"/>
&#x20; \</a>
\</p>

---

## ⭐ Support

If you find this project interesting or useful, consider giving the repository a ⭐ on GitHub!

Your support and feedback are always appreciated.

---

\<p align="center">
&#x20; \<strong>Built with ❤️ and a passion for technology.\</strong>
&#x20; \<br/>
&#x20; \<sub>© 2026 Event Management System\</sub>
\</p>
