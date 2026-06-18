import nodemailer from "nodemailer";

export const sendOtpMail = async (email, otp) => {
const transporter = nodemailer.createTransport({
service: "gmail",
auth: {
user: process.env.EMAIL,
pass: process.env.APP_PASSWORD,
},
});

await transporter.sendMail({
from: process.env.EMAIL,
to: email,
subject: "Verify Email",
html: `       <h2>Email Verification</h2>       <p>Your OTP is:</p>       <h1>${otp}</h1>       <p>Valid for 10 minutes.</p>
    `,
});
};
