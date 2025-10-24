Digital Resume Builder

A full-stack MERN application that lets users create, preview, and export professional resumes.  
Built with React, Express, MongoDB, and Node.js — designed for simplicity, speed, and customization.

Features

User registration and login with secure authentication
Resume editor with live preview
Multiple resume templates and themes
PDF export functionality
MongoDB Atlas integration for persistent storage
Backend API for resume management

Tech Stack

| Layer       | Technology                     |
|------------|---------------------------------|
| Frontend   | React (resume-frontend-fresh)   |
| Backend    | Node.js, Express                |
| Database   | MongoDB Atlas                   |
| Auth       | JWT-based authentication        |
| Styling    | CSS Modules / Custom styles     |

Backend setup

  cd backend
  npm install
  Create a .env file with your MongoDB URI and JWT secret
  npm run dev

Frontend setup

  cd ../resume-frontend-fresh
  npm install
  npm start

Build frontend for production

  npm run build

Environment Variables
  Create a .env file in the backend/ folder:
  PORT=5000
  MONGO_URI=your_mongodb_connection_string
  JWT_SECRET=your_jwt_secret_key

PDF Export
The resume preview includes a button to export your resume as a downloadable PDF using browser print styles.
 Future Enhancements
- Add drag-and-drop resume sections
- Support for multiple user resumes
- Dark mode toggle
- Resume sharing via link
  
Contact

Connect with me on LinkedIn- www.linkedin.com/in/vaishnavi-paturkar-6b51b92b2
---


