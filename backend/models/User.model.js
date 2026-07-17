const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, 
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: function (v) {
          return /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email address!`,
      },
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      // ✅ Removed select: false so login can access password
    },
    role: { 
      type: String, 
      enum: ['admin', 'user', 'moderator'], // ✅ Added enum for validation
      default: "user" 
    },
    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true, uppercase: true },
      zipCode: { type: String, trim: true },
      country: { type: String, default: "Alg", trim: true },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// ✅ Simplified pre-save middleware (since role is string, no need for Role model lookup)
userSchema.pre('save', function (next) {
  // Set default role if not provided
  if (this.isNew && !this.role) {
    this.role = 'user';
  }
  next();
});

module.exports = mongoose.model("User", userSchema);