import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import { OTP } from "../models/otp.model.js";
import { sendOtpMail } from "../utils/sendMail.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const forgotPassword = asyncHandler(async (req, res) => {
const { email } = req.body;

if (!email) {
return res.status(400).json({
success: false,
message: "Email is required",
});
}

const user = await User.findOne({ email });

if (!user) {
return res.status(404).json({
success: false,
message: "User not found",
});
}

const otp = Math.floor(
100000 + Math.random() * 900000
).toString();

const hashedOtp = await bcrypt.hash(otp, 10);

await OTP.deleteMany({ email });

await OTP.create({
email,
otp: hashedOtp,
attempts: 0,
purpose: "reset-password",
});

await sendOtpMail(email, otp);

return res.status(200).json({
success: true,
message: "Password reset OTP sent successfully",
});
});

export const verifyResetOtp = asyncHandler(async (req, res) => {
const { email, otp } = req.body;

if (!email || !otp) {
return res.status(400).json({
success: false,
message: "Email and OTP are required",
});
}

const otpDoc = await OTP.findOne({ email });

if (!otpDoc) {
return res.status(400).json({
success: false,
message: "OTP expired",
});
}

const isOtpValid = await bcrypt.compare(
otp,
otpDoc.otp
);

if (!isOtpValid) {
return res.status(400).json({
success: false,
message: "Invalid OTP",
});
}

return res.status(200).json({
success: true,
message: "OTP verified successfully",
});
});

export const resetPassword = asyncHandler(async (req, res) => {
const { email, newPassword } = req.body;

if (!email || !newPassword) {
return res.status(400).json({
success: false,
message: "Email and new password are required",
});
}

const user = await User.findOne({ email });

if (!user) {
return res.status(404).json({
success: false,
message: "User not found",
});
}

user.password = newPassword;

await user.save();

await OTP.deleteMany({ email });

return res.status(200).json({
success: true,
message: "Password reset successfully",
});
});
