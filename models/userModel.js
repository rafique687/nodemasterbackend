const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    app_name: {
      type: String,
    },

    user_id: {
      type: String,
    },

    mobile: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "active", "inactive"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// FIX HERE
module.exports =
  mongoose.models.User ||
  mongoose.model("User", UserSchema);