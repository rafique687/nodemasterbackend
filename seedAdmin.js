// seedAdmin.js

require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Admin = require('./models/Admin');

const connectDB = require("./db");
connectDB();

const seedAdmin = async () => {
  const exists = await Admin.findOne({ email: 'admin@gmail.com' });

  if (exists) {
    console.log("Admin already exists");
    return;
  }

  await Admin.create({
    name: "Super Admin",
    email: "admin@gmail.com",
    password: "123456", // ✅ plain password
  });

  console.log("Admin created");
};

seedAdmin();