import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
    usenrname: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },

    fullname:{
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        unique: true,
        index: true,
    },

    password: {
        type: String,
        default: null,
    },

    googleId: {
        type: String,
        default: null,
    },

    verifyCode: {
        type: String,
        default: null,
    },

    verifyCodeExpiry: {
        type: Date,
        default: null,
    },

    isVerified: {
        type: Boolean,
        default: false,
    }
    
}, { timestamps: true })

//hash password

//check password

//create access token

//create refresh token

export const User = mongoose.model("User",UserSchema)