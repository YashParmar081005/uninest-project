// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');

// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// const studentRoutes = require('./routes/studentRoutes');
// const adminRoutes = require('./routes/adminRoutes');
// const companyRoutes = require('./routes/companyRoutes');
// const universityRoutes = require('./routes/universityRoutes');

// // Use Routes
// app.use('/api/students', studentRoutes);
// app.use('/api/admins', adminRoutes);
// app.use('/api/companies', companyRoutes);
// app.use('/api/universities', universityRoutes);

// // MongoDB connection
// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('✅ MongoDB Connected'))
// .catch(err => console.error('❌ MongoDB connection error:', err));

// // Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
// server.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

// Routes
import studentRoutes from "./routes/studentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import universityRoutes from "./routes/universityRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// API routes
app.use("/api/students", studentRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/universities", universityRoutes);

// Connect DB and start server
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
});

