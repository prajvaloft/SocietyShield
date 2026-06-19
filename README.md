<p align="center">
  <h1 align="center">🛡️ Society Shield</h1>
  <p align="center">
    Community Crime Reporting & Monitoring Platform
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/FastAPI-Backend-green">
  <img src="https://img.shields.io/badge/React-Frontend-blue">
  <img src="https://img.shields.io/badge/PostgreSQL-Database-blue">
  <img src="https://img.shields.io/badge/OpenStreetMap-Mapping-orange">
</p>
# 🛡️ Society Shield

A community-driven crime reporting and monitoring platform built with FastAPI, PostgreSQL, React, and OpenStreetMap.

Society Shield helps communities report incidents, enables administrators to verify reports, and visualizes verified incidents through an interactive dashboard and crime map.

---

# 📸 Screenshots

## Admin Dashboard

![Admin Dashboard](screenshots/dashboard.png)

## Pending Reports

![Pending Reports](screenshots/pending-reports.png)

## Crime Map

![Crime Map](screenshots/crime-map.png)

---

# 🚀 Features

### Incident Reporting System

* Community crime reporting backend
* Incident title, description, and location support
* PostgreSQL data storage

### Admin Dashboard

* View pending reports
* Verify reports
* Reject reports
* Administrative moderation workflow

### Verified Alerts

* Display verified incidents
* Separate verified and pending reports
* Real-time dashboard updates

### Dashboard Statistics

* Total verified reports
* Total pending reports
* Quick overview cards

### Crime Map

* OpenStreetMap integration
* Interactive location visualization
* Incident marker support

---

# 🏗️ Project Architecture

Citizen Reports

↓

FastAPI Backend

↓

PostgreSQL Database

↓

Admin Verification

↓

Verified Alerts

↓

React Admin Dashboard

↓

Crime Map Visualization

---

# 🛠️ Tech Stack

## Frontend

* React
* Vite
* React Leaflet
* OpenStreetMap

## Backend

* FastAPI
* SQLAlchemy
* Pydantic

## Database

* PostgreSQL

## Version Control

* Git
* GitHub

---

# 📂 Project Structure

```text
SocietyShield/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── database.py
│   │
│   ├── requirements.txt
│   └── README.md
│
├── admin_dashboard/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd admin_dashboard

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# 📡 API Endpoints

## Reports

```http
POST /reports
GET /reports
```

## Admin

```http
GET /admin/pending-reports

POST /admin/verify-report/{report_id}

POST /admin/reject-report/{report_id}
```

## Alerts

```http
GET /alerts
```

---

# ✅ Current Progress

* FastAPI backend completed
* PostgreSQL integration completed
* Report management completed
* Admin verification system completed
* Admin rejection system completed
* Verified alerts API completed
* React admin dashboard completed
* Dashboard statistics completed
* OpenStreetMap integration completed
* Git version control setup completed

---

# 🔮 Future Enhancements

* User authentication
* Login and registration system
* Role-based access control
* Report submission UI
* Search and filtering
* AI-assisted report validation
* Email notifications
* Crime heatmaps
* Advanced analytics
* Mobile application

---

# 🎯 Project Goal

To create a scalable community safety platform that enables citizens to report incidents and helps administrators verify information before it is shared with the public.

---

# 👨‍💻 Author

Prajval Damerla

Full Stack Developer | Python | FastAPI | React | PostgreSQL

Built as a community safety and crime monitoring platform.
