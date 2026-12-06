
const crypto = require("crypto");

// Generate a random 6-digit OTP
const generateOTP = () => {
  return crypto.randomInt(0, 1000000).toString().padStart(6, "0");
};

// Hash OTP using a private server-side secret
const hashOTP = (otp) => {
  if (!process.env.OTP_SECRET) {
    throw new Error("OTP_SECRET is missing from environment variables.");
  }

  return crypto
    .createHmac("sha256", process.env.OTP_SECRET)
    .update(otp)
    .digest("hex");
};

// Verify OTP securely
const verifyOTP = (enteredOTP, storedHash) => {
  if (
    typeof enteredOTP !== "string" ||
    typeof storedHash !== "string" ||
    !/^\d{6}$/.test(enteredOTP)
  ) {
    return false;
  }

  const enteredHash = Buffer.from(hashOTP(enteredOTP), "hex");
  const savedHash = Buffer.from(storedHash, "hex");

  if (enteredHash.length !== savedHash.length) {
    return false;
  }

  return crypto.timingSafeEqual(enteredHash, savedHash);
};

module.exports = {
  generateOTP,
  hashOTP,
  verifyOTP
};
