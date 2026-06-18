import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const signin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password required",
    });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const isValidPassword =
    await user.isPasswordCorrect(password);

  if (!isValidPassword) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  const accessToken =
    user.generateAccessToken();

  return res
    .cookie("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    })
    .status(200)
    .json({
      success: true,
      token: accessToken,
      user,
    });
});

export const logout = asyncHandler(async (req, res) => {
  return res
    .clearCookie("token")
    .status(200)
    .json({
      success: true,
      message: "Logged out successfully",
    });
});