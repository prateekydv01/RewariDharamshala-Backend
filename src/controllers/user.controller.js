import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"

export const signUp = asyncHandler(async (req, res) => {
    
})

//  /api/user/sign-up
// /api/user/verify-code
// /api/user/sign-in
// /api/user/logout
// /api/user/getCurrentUser


