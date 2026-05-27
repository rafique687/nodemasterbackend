const express = require("express");
const app = express();
const cors = require("cors");

const connectDB = require("./db");
connectDB();

// ✅ CORS FIX
app.use(cors());

// ✅ BODY PARSERS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// ✅ STATIC FILES
app.use("/uploads", express.static("uploads"));

// ROUTES

const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/routeCategory");
const product = require("./routes/productRote");
const superadmin = require("./routes/adminAuthRoutes");

//app.use('/api/admin/auth', require('./routes/adminAuthRoutes'));
app.use("/api/users", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/product",product);
app.use("/api/admin",superadmin);

// HOME
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});