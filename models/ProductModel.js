const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    app_id: {
      type: String,
      required: true,
    },

      category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    price: {
      type: Number,
      required: true,
    },

    quantity: {
      type: Number,
      default: 0,
    },

   status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "inactive"],
      
      default: "PENDING",
    },

    images: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports= mongoose.model("Product", productSchema);