CareerBridge – Job & Internship Portal

Project Overview

CareerBridge is a full-stack web application designed to manage job and internship opportunities. It allows users to create, view, update and delete job listings.

Technologies Used

Frontend

- React.js
- Vite
- CSS
- JavaScript

Backend

- Node.js
- Express.js
- REST API

Database

- MongoDB
- Mongoose

Current Features

- Responsive job portal interface
- Add job and internship opportunities
- View available opportunities
- Update job details
- Delete job listings
- MongoDB database integration
- REST API integration
- Reusable React components
- Basic request validation and error handling (subject to final testing)

Project Structure

CareerBridge/
├── frontend/
│   └── src/
│       ├── components/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
└── README.md

Installation and Setup

Backend

cd backend
npm install
npm run dev

Configure the MongoDB connection string and port in the backend ".env" file.

Frontend

Open another terminal:

cd frontend
npm install
npm run dev

API Endpoints

Method| Endpoint| Purpose
GET| /api/jobs| Get all jobs
GET| /api/jobs/:id| Get one job
POST| /api/jobs| Create a job
PUT| /api/jobs/:id| Update a job
DELETE| /api/jobs/:id| Delete a job

Testing

The application should be tested for job creation, listing, updating, deletion, database connectivity and validation responses.

Future Improvements

- User registration and login
- Password hashing and JWT authentication
- Role-based access control
- Job application management
- Production deployment

Conclusion

CareerBridge demonstrates a full-stack job and internship management application using React, Node.js, Express and MongoDB.
