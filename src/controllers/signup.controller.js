import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import { OTP } from "../models/otp.model.js";
import { sendOtpMail } from "../utils/sendMail.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const signup = asyncHandler(async (req, res) => {
const { fullname, username, email, password } = req.body;

if (!fullname || !username || !email || !password) {
return res.status(400).json({
success: false,
message: "All fields are required",
});
}

const existingUser = await User.findOne({
$or: [{ email }, { username }],
});

if (existingUser) {
return res.status(409).json({
success: false,
message: "User already exists",
});
}

const otp = Math.floor(
100000 + Math.random() * 900000
).toString();

const hashedOtp = await bcrypt.hash(otp, 10);

await OTP.deleteMany({ email });

await OTP.create({
fullname,
username,
email,
password,
otp: hashedOtp,
attempts: 0,
lastSentAt: new Date(),
});

await sendOtpMail(email, otp);

return res.status(200).json({
success: true,
message: "OTP sent successfully",
});
});

export const verifySignupOtp = asyncHandler(async (req, res) => {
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
otpDoc.attempts += 1;
await otpDoc.save();

```
if (otpDoc.attempts >= 5) {
  await OTP.deleteOne({
    _id: otpDoc._id,
  });
}

return res.status(401).json({
  success: false,
  message: "Invalid OTP",
});
```

}

const existingUser = await User.findOne({
$or: [
{ email: otpDoc.email },
{ username: otpDoc.username },
],
});

if (existingUser) {
await OTP.deleteOne({
_id: otpDoc._id,
});

```
return res.status(409).json({
  success: false,
  message: "User already exists",
});
```

}

const user = await User.create({
fullname: otpDoc.fullname,
username: otpDoc.username,
email: otpDoc.email,
password: otpDoc.password,
});

await OTP.deleteOne({
_id: otpDoc._id,
});

const accessToken = user.generateAccessToken();

const createdUser = await User.findById(
user._id
).select("-password");

return res
.cookie("token", accessToken, {
httpOnly: true,
secure: process.env.NODE_ENV === "production",
sameSite: "strict",
maxAge: 24 * 60 * 60 * 1000,
})
.status(201)
.json({
success: true,
message: "Account created successfully",
token: accessToken,
user: createdUser,
});
});

export const resendSignupOtp = asyncHandler(async (req, res) => {
const { email } = req.body;

if (!email) {
return res.status(400).json({
success: false,
message: "Email is required",
});
}

const otpDoc = await OTP.findOne({ email });

if (!otpDoc) {
return res.status(404).json({
success: false,
message:
"Signup session expired. Please register again.",
});
}

const otp = Math.floor(
100000 + Math.random() * 900000
).toString();

const hashedOtp = await bcrypt.hash(
otp,
10
);

otpDoc.otp = hashedOtp;
otpDoc.attempts = 0;
otpDoc.lastSentAt = new Date();

await otpDoc.save();

await sendOtpMail(email, otp);

return res.status(200).json({
success: true,
message: "OTP resent successfully",
});
});
