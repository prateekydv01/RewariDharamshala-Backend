import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getCurrentUser = asyncHandler(
  async (req, res) => {
    const user = await User.findById(
      req.user._id
    ).select("-password");

    return res.status(200).json({
      success: true,
      user,
    });
  }
);