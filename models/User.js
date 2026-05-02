import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  mobile: {
    type: String,
    required: true
  },
  
  isAdmin: {
    type: Boolean,
    default: false, // Set true manually for admin
  },
});

const User = mongoose.model("User", userSchema);

export default User;
