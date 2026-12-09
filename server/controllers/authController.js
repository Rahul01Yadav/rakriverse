const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const { sendOTPEmail } = require("../config/email");
const { generateOTP, hashOTP, verifyOTP } = require("../utils/otp");

// SETTINGS
const OTP_EXPIRY = 5 * 60 * 1000; // 5 minutes
const RESEND_COOLDOWN = 60 * 1000; // 60 seconds
const MAX_OTP_ATTEMPTS = 5;
const RESET_TOKEN_EXPIRY = 10 * 60 * 1000; // 10 minutes

// PUBLIC USER DATA
// PUBLIC USER DATA
const getPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  isEmailVerified: user.isEmailVerified,
  isAccountVerified: user.isAccountVerified,

  // Player progression
  xp: user.xp,
  coins: user.coins,
  quizzesPlayed: user.quizzesPlayed,
  rank: user.rank,
  rankLevel: user.rankLevel,

  // Player statistics
  accuracy: user.accuracy,
  currentStreak: user.currentStreak,
  longestStreak: user.longestStreak,
  lastQuizDate: user.lastQuizDate,

  rewards: user.rewards,
});

// VALIDATE EMAIL
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// CREATE OTP DATA
const createOTPData = (otp) => ({
  codeHash: hashOTP(otp),
  expiresAt: new Date(Date.now() + OTP_EXPIRY),
  attempts: 0,
  lastSentAt: new Date(),
});

// CLEAR OTP DATA
const clearOTPData = () => ({
  codeHash: null,
  expiresAt: null,
  attempts: 0,
  lastSentAt: null,
});

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({
        message: "Please fill all required fields.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: existingUser.isAccountVerified
          ? "Email is already registered. Please log in."
          : "Account is awaiting verification. Please request a new OTP.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const otp = generateOTP();

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      isEmailVerified: false,
      isAccountVerified: false,
      registrationOtp: createOTPData(otp),
      requiresEmailVerification: true,
    });

    try {
      await sendOTPEmail(normalizedEmail, otp, "registration");
    } catch (emailError) {
      console.error("REGISTRATION EMAIL ERROR:", {
        code: emailError.code,
        responseCode: emailError.responseCode,
        command: emailError.command,
        message: emailError.message,
      });

      return res.status(503).json({
        message:
          "Account created, but OTP email could not be sent. Please try resending the OTP.",
      });
    }

    return res.status(201).json({
      message: "Registration started. Please verify your email using the OTP.",
      email: normalizedEmail,
    });
  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      message: "Server error during registration.",
    });
  }
};

// VERIFY REGISTRATION OTP
const verifyRegistrationOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        message: "Account not found.",
      });
    }

    if (user.isAccountVerified === true) {
      return res.status(200).json({
        message: "Account is already verified.",
      });
    }

    const otpData = user.registrationOtp;

    if (!otpData?.codeHash || !otpData.expiresAt) {
      return res.status(400).json({
        message: "No active OTP found. Please request a new OTP.",
      });
    }

    if (Date.now() > new Date(otpData.expiresAt).getTime()) {
      user.registrationOtp = clearOTPData();
      await user.save();

      return res.status(400).json({
        message: "OTP has expired. Please request a new one.",
      });
    }

    if (otpData.attempts >= MAX_OTP_ATTEMPTS) {
      user.registrationOtp = clearOTPData();
      await user.save();

      return res.status(429).json({
        message: "Too many incorrect attempts. Please request a new OTP.",
      });
    }

    if (!verifyOTP(String(otp), otpData.codeHash)) {
      otpData.attempts += 1;
      await user.save();

      return res.status(400).json({
        message: "Incorrect OTP.",
      });
    }

    user.isEmailVerified = true;
    user.isAccountVerified = true;
    user.requiresEmailVerification = false;
    user.registrationOtp = clearOTPData();

    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      message: "Email verified successfully! Your account is now active.",
      token,
      user: getPublicUser(user),
    });
  } catch (error) {
    console.error("Registration OTP Error:", error);

    return res.status(500).json({
      message: "Unable to verify OTP.",
    });
  }
};

// RESEND REGISTRATION OTP
const resendRegistrationOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        message: "Account not found.",
      });
    }

    if (user.isAccountVerified === true) {
      return res.status(400).json({
        message: "Account is already verified.",
      });
    }

    const lastSentAt = user.registrationOtp?.lastSentAt;

    if (
      lastSentAt &&
      Date.now() - new Date(lastSentAt).getTime() < RESEND_COOLDOWN
    ) {
      return res.status(429).json({
        message: "Please wait 60 seconds before requesting another OTP.",
      });
    }

    const otp = generateOTP();

    user.registrationOtp = createOTPData(otp);
    await user.save();

    try {
      await sendOTPEmail(user.email, otp, "registration");
    } catch (emailError) {
      console.error("RESEND OTP EMAIL ERROR:", {
        code: emailError.code,
        responseCode: emailError.responseCode,
        command: emailError.command,
        message: emailError.message,
      });

      user.registrationOtp = clearOTPData();
      await user.save();

      return res.status(503).json({
        message: "Unable to send OTP. Please try again later.",
      });
    }

    return res.status(200).json({
      message: "A new OTP has been sent to your email.",
    });
  } catch (error) {
    console.error("Resend Registration OTP Error:", error);

    return res.status(500).json({
      message: "Unable to resend OTP.",
    });
  }
};

// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        message: "Please enter your email and password.",
      });
    }

    const normalizedIdentifier = identifier.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedIdentifier,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // New accounts explicitly marked false must verify email.
    // Older accounts without this field remain accessible.
    if (
      user.requiresEmailVerification === true &&
      user.isAccountVerified !== true
    ) {
      return res.status(403).json({
        message: "Please verify your email before logging in.",
        requiresVerification: true,
        email: user.email,
      });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      message: "Login successful!",
      token,
      user: getPublicUser(user),
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      message: "Server error during login.",
    });
  }
};

// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !isValidEmail(email.trim())) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    // Generic response prevents account enumeration.
    const responseMessage =
      "If an account exists with this email, a password reset OTP will be sent.";

    if (!user || user.isAccountVerified === false) {
      return res.status(200).json({
        message: responseMessage,
      });
    }

    const lastSentAt = user.passwordResetOtp?.lastSentAt;

    if (
      lastSentAt &&
      Date.now() - new Date(lastSentAt).getTime() < RESEND_COOLDOWN
    ) {
      return res.status(429).json({
        message: "Please wait 60 seconds before requesting another OTP.",
      });
    }

    const otp = generateOTP();

    user.passwordResetOtp = createOTPData(otp);
    user.passwordResetTokenHash = null;

    await user.save();

    try {
      await sendOTPEmail(user.email, otp, "password-reset");
    } catch (emailError) {
      user.passwordResetOtp = clearOTPData();
      await user.save();

      return res.status(503).json({
        message: "Unable to send password reset OTP. Please try again later.",
      });
    }

    return res.status(200).json({
      message: responseMessage,
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);

    return res.status(500).json({
      message: "Unable to process password reset request.",
    });
  }
};

// VERIFY PASSWORD RESET OTP
const verifyResetOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid or expired OTP.",
      });
    }

    const otpData = user.passwordResetOtp;

    if (
      !otpData?.codeHash ||
      !otpData.expiresAt ||
      Date.now() > new Date(otpData.expiresAt).getTime()
    ) {
      return res.status(400).json({
        message: "OTP is invalid or expired.",
      });
    }

    if (otpData.attempts >= MAX_OTP_ATTEMPTS) {
      user.passwordResetOtp = clearOTPData();
      await user.save();

      return res.status(429).json({
        message: "Too many incorrect attempts. Request a new OTP.",
      });
    }

    if (!verifyOTP(String(otp), otpData.codeHash)) {
      otpData.attempts += 1;
      await user.save();

      return res.status(400).json({
        message: "Incorrect OTP.",
      });
    }

    // Create a random one-time reset authorization.
    const resetToken = crypto.randomBytes(32).toString("hex");

    user.passwordResetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Reuse OTP expiry field for the short-lived reset authorization.
    user.passwordResetOtp = {
      ...clearOTPData(),
      expiresAt: new Date(Date.now() + RESET_TOKEN_EXPIRY),
    };

    await user.save();

    return res.status(200).json({
      message: "OTP verified. You can now reset your password.",
      resetToken,
    });
  } catch (error) {
    console.error("Verify Reset OTP Error:", error);

    return res.status(500).json({
      message: "Unable to verify password reset OTP.",
    });
  }
};

// RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword, confirmPassword } = req.body;

    if (!email || !resetToken || !newPassword || !confirmPassword) {
      return res.status(400).json({
        message: "Please fill all required fields.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user || !user.passwordResetTokenHash) {
      return res.status(400).json({
        message: "Invalid or expired reset authorization.",
      });
    }

    const expiresAt = user.passwordResetOtp?.expiresAt;

    if (!expiresAt || Date.now() > new Date(expiresAt).getTime()) {
      user.passwordResetTokenHash = null;
      user.passwordResetOtp = clearOTPData();
      await user.save();

      return res.status(400).json({
        message: "Reset authorization expired. Please start again.",
      });
    }

    const submittedHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const storedHash = Buffer.from(user.passwordResetTokenHash, "hex");
    const receivedHash = Buffer.from(submittedHash, "hex");

    if (
      storedHash.length !== receivedHash.length ||
      !crypto.timingSafeEqual(storedHash, receivedHash)
    ) {
      return res.status(400).json({
        message: "Invalid reset authorization.",
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.passwordResetTokenHash = null;
    user.passwordResetOtp = clearOTPData();

    await user.save();

    return res.status(200).json({
      message:
        "Password reset successfully. Please log in with your new password.",
    });
  } catch (error) {
    console.error("Reset Password Error:", error);

    return res.status(500).json({
      message: "Unable to reset password.",
    });
  }
};

// CHANGE PASSWORD WHILE LOGGED IN
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        message: "Please fill all password fields.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: "New passwords do not match.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "New password must contain at least 8 characters.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect.",
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);

    // Invalidate any outstanding password reset authorization.
    user.passwordResetTokenHash = null;
    user.passwordResetOtp = clearOTPData();

    await user.save();

    return res.status(200).json({
      message: "Password changed successfully.",
    });
  } catch (error) {
    console.error("Change Password Error:", error);

    return res.status(500).json({
      message: "Unable to change password.",
    });
  }
};



// UPDATE PLAYER PROFILE
const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Display name cannot be empty.",
      });
    }

    const updatedName = name.trim();

    if (updatedName.length > 40) {
      return res.status(400).json({
        message: "Display name cannot exceed 40 characters.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    user.name = updatedName;

    await user.save();

    return res.status(200).json({
      message: "Display name updated successfully!",
      user: getPublicUser(user),
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      message: "Unable to update profile.",
    });
  }
};


// CALCULATE PLAYER RANK
const calculateRank = (quizzesPlayed) => {
  const ranks = ["Bronze", "Silver", "Gold", "Platinum", "Diamond"];

  // Initial rank before completing any quiz
  if (quizzesPlayed <= 0) {
    return {
      rank: "Bronze",
      rankLevel: "V",
    };
  }

  // First 500 quizzes: 5 ranks, 5 levels each
  if (quizzesPlayed <= 500) {
    const rankIndex = Math.floor((quizzesPlayed - 1) / 100);

    const levelIndex = Math.floor(((quizzesPlayed - 1) % 100) / 20);

    const levels = ["V", "IV", "III", "II", "I"];

    return {
      rank: ranks[rankIndex],
      rankLevel: levels[levelIndex],
    };
  }

  // After 500 quizzes: Diamond Elite progression
  const eliteLevel = Math.floor((quizzesPlayed - 501) / 100) + 1;

  const toRoman = (number) => {
    const values = [
      [1000, "M"],
      [900, "CM"],
      [500, "D"],
      [400, "CD"],
      [100, "C"],
      [90, "XC"],
      [50, "L"],
      [40, "XL"],
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"],
    ];

    let result = "";

    for (const [value, symbol] of values) {
      while (number >= value) {
        result += symbol;
        number -= value;
      }
    }

    return result;
  };

  return {
    rank: "Diamond Elite",
    rankLevel: toRoman(eliteLevel),
  };
};

// SAVE QUIZ RESULT
const saveQuizResult = async (req, res) => {
  try {
    const { score, correct, total } = req.body;

    if (
      typeof score !== "number" ||
      typeof correct !== "number" ||
      typeof total !== "number" ||
      !Number.isFinite(score) ||
      !Number.isInteger(correct) ||
      !Number.isInteger(total) ||
      total <= 0 ||
      correct < 0 ||
      correct > total ||
      score < 0
    ) {
      return res.status(400).json({
        message: "Invalid quiz result.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    const yesterdayDate = new Date(`${today}T00:00:00+05:30`);
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);

    const yesterday = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(yesterdayDate);

    if (user.lastQuizDate !== today) {
      if (user.lastQuizDate === yesterday) {
        user.currentStreak += 1;
      } else {
        user.currentStreak = 1;
      }

      user.lastQuizDate = today;
    }

    const oldPlayed = user.quizzesPlayed;

    const newAccuracy =
      (user.accuracy * oldPlayed + (correct / total) * 100) / (oldPlayed + 1);

    // Update quiz statistics
    user.quizzesPlayed += 1;

    // Calculate XP rewards
    let earnedXP = 50;

    const percentage = (correct / total) * 100;

    if (percentage === 100) {
      earnedXP += 30;
    } else if (percentage >= 80) {
      earnedXP += 20;
    }

    // Calculate coin rewards
    let earnedCoins = 10;

    if (percentage === 100) {
      earnedCoins += 10;
    } else if (percentage >= 80) {
      earnedCoins += 5;
    }

    // Update XP and coins
    user.xp += earnedXP;
    user.coins += earnedCoins;

    // Update accuracy
    user.accuracy = Math.round(newAccuracy);

    // Update rank
    const newRank = calculateRank(user.quizzesPlayed);

    user.rank = newRank.rank;
    user.rankLevel = newRank.rankLevel;

    // Update longest streak
    user.longestStreak = Math.max(user.longestStreak, user.currentStreak);

    await user.save();

    return res.status(200).json({
      message: "Quiz result saved successfully!",
      user: {
        xp: user.xp,
        coins: user.coins,
        quizzesPlayed: user.quizzesPlayed,
        rank: user.rank,
        rankLevel: user.rankLevel,
        accuracy: user.accuracy,
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        lastQuizDate: user.lastQuizDate,
        earnedXP,
        earnedCoins,
      },
    });
  } catch (error) {
    console.error("Save Quiz Result Error:", error);

    return res.status(500).json({
      message: "Unable to save quiz result.",
    });
  }
};


module.exports = {
  registerUser,
  verifyRegistrationOTP,
  resendRegistrationOTP,
  loginUser,
  forgotPassword,
  verifyResetOTP,
  resetPassword,
  changePassword,
  updateProfile,
  saveQuizResult,
};