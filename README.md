# Digital Grievance Redressal System (CMS)

A **Digital Grievance Redressal System** designed to help students submit, track, and resolve complaints efficiently within an educational institution.
The system ensures transparency, accountability, and faster grievance resolution through a structured workflow involving students, administrators, and departments.

---

## 📌 Problem Statement

In many educational institutions, students face difficulties reporting issues such as infrastructure problems, hostel concerns, academic queries, or administrative delays. Traditional complaint systems are often manual, slow, and lack transparency.

There is a need for a **centralized digital platform** where students can easily submit complaints and track their resolution status.

---

## 🎯 Objective

The main objectives of this system are:

* Provide a **centralized grievance submission platform**
* Enable **transparent complaint tracking**
* Improve communication between **students, admin, and departments**
* Reduce the time required for resolving issues
* Maintain **structured complaint records**

---

## ⚙️ System Workflow

### Student Workflow

1. Student logs into the system
2. Submits a grievance through the complaint form
3. Complaint is stored in the database
4. Student can track the complaint status
5. Receives updates when the complaint is resolved

### Admin Workflow

1. Admin logs into the admin dashboard
2. Views all submitted complaints
3. Assigns complaints to respective departments
4. Monitors system reports

### Department Workflow

1. Department receives assigned complaints
2. Updates complaint status (Pending → In Progress → Resolved)
3. Student receives updates about resolution

---

## 🏗️ Project Structure

```
Digital-grievance-Redressal-CMS
│
├── admin
│   ├── admin-login.html
│   └── admin-dashboard.html
│
├── department
│   ├── department-login.html
│   └── department-dashboard.html
│
├── pages
│   ├── student-login.html
│   ├── student-dashboard.html
│   ├── submit-complaint.html
│   └── track-complaint.html
│
├── assets
│   └── images / icons
│
├── index.html
├── submit.html
├── track.html
├── admin.html
│
├── styles.css
├── script.js
│
├── server.js
├── database.js
└── package.json
```

---

## 💻 Technologies Used

### Frontend

* HTML
* CSS
* Tailwind CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### Tools

* VS Code
* Git & GitHub

---

## 🚀 Features

* Student complaint submission
* Complaint status tracking
* Admin complaint management
* Department workflow management
* Structured complaint database
* Responsive user interface
* Secure backend APIs

---

## 🔮 Future Enhancements

* Email notification system
* AI-assisted complaint writing
* Complaint analytics dashboard
* Mobile application integration
* Cloud database deployment

---

## � Deployment on Render

### Prerequisites

1. **Render Account**: Sign up at [render.com](https://render.com)
2. **PostgreSQL Database**: Create a PostgreSQL database on Render or use a cloud provider

### Environment Variables

Set the following environment variables in your Render service:

```
DATABASE_URL=postgresql://username:password@host:port/database
NODE_ENV=production
PORT=10000
```

### Deployment Steps

1. **Connect Repository**: Link your GitHub repository to Render
2. **Configure Service**:
   - Runtime: Node.js
   - Build Command: `npm install`
   - Start Command: `npm start`
3. **Add Environment Variables**: Set `DATABASE_URL` and other required variables
4. **Deploy**: Render will automatically build and deploy your application

### Database Setup

1. Create a PostgreSQL database on Render
2. Copy the connection string from Render dashboard
3. Set it as `DATABASE_URL` environment variable
4. The application will automatically create tables on first run

---

**Lakshmi R**

GitHub:
https://github.com/LAKSHMI-144

---

## 📜 License

This project is created for educational and hackathon purposes.
