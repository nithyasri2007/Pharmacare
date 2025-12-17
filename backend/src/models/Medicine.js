const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide medicine name"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Please provide a category"],
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: [true, "Please provide a brand"],
    },
    price: {
      type: Number,
      required: [true, "Please provide a price"],
      min: 0,
    },
    stock: {
      type: Number,
      required: [true, "Please provide stock quantity"],
      min: 0,
      default: 0,
    },
    expiryDate: {
      type: Date,
      required: [true, "Please provide expiry date"],
    },
    manufacturer: {
      type: String,
      trim: true,
    },
    dosage: {
      type: String,
      trim: true,
    },
    sideEffects: {
      type: String,
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "out-of-stock"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

// Index for searching
medicineSchema.index({ name: "text", description: "text" });

// Check if medicine is expired
medicineSchema.methods.isExpired = function () {
  return new Date() > this.expiryDate;
};

// Update status based on stock
medicineSchema.pre("save", function (next) {
  if (this.stock === 0) {
    this.status = "out-of-stock";
  } else if (this.status === "out-of-stock" && this.stock > 0) {
    this.status = "active";
  }
  next();
});

module.exports = mongoose.model("Medicine", medicineSchema);
