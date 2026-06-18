import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  fullname: String,

  username: String,

  email: String,

  password: String,

  otp: String,

  attempts: {
    type: Number,
    default: 0,
  },

  expiresAt: {
    type: Date,
    default: () =>
      Date.now() + 10 * 60 * 1000,
  },
});

otpSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

export const OTP = mongoose.model(
  "OTP",
  otpSchema
);