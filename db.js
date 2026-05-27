const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://mdrafiquemusa_db_user:Hlvk9cHumPv5yR4B@namaste.nrk6ygw.mongodb.net/MasterApp"
    );

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("Mongo Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;