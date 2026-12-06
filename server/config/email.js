
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD
  }
});

const sendOTPEmail = async (email, otp, purpose = "registration") => {
  const subject =
    purpose === "password-reset"
      ? "RaKriVerse Password Reset OTP"
      : "Verify Your RaKriVerse Account";

  const heading =
    purpose === "password-reset"
      ? "Password Reset Verification"
      : "Verify Your Email Address";

  const message =
    purpose === "password-reset"
      ? "Use this OTP to reset your RaKriVerse password."
      : "Use this OTP to verify your RaKriVerse account.";

  await transporter.sendMail({
    from: `"RaKriVerse" <${process.env.EMAIL_USER}>`,
    to: email,
    subject,

    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 25px; border: 1px solid #ddd; border-radius: 12px;">

        <h2 style="color: #6c4cff;">RaKriVerse</h2>

        <h3>${heading}</h3>

        <p>${message}</p>

        <div style="background: #f3f0ff; padding: 18px; text-align: center; border-radius: 8px;">

          <h1 style="letter-spacing: 8px; color: #6c4cff;">
            ${otp}
          </h1>

        </div>

        <p>This OTP expires in 5 minutes.</p>

        <p style="color: #888; font-size: 13px;">
          If you did not request this OTP, please ignore this email.
        </p>

        <hr />

        <p style="font-size: 12px; color: #888;">
          RaKriVerse Account Security
        </p>

      </div>
    `
  });
};

module.exports = {
  sendOTPEmail
};
