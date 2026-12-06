const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema(
  {
    // Store only the hashed OTP, never the original OTP
    codeHash: {
      type: String,
      default: null,
    },

    expiresAt: {
      type: Date,
      default: null,
    },

    attempts: {
      type: Number,
      default: 0,
    },

    lastSentAt: {
      type: Date,
      default: null,
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    // Basic profile
    name: {
      type: String,
      required: true,
      trim: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    // Account details
    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    // Contact verification
    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    isPhoneVerified: {
      type: Boolean,
      default: false,
    },

    isAccountVerified: {
      type: Boolean,
      default: false,
    },

    requiresEmailVerification: {
      type: Boolean,
      default: false,
    },

    // Registration OTP
    registrationOtp: {
      type: otpSchema,
      default: () => ({}),
    },

    // Forgot password OTP
    passwordResetOtp: {
      type: otpSchema,
      default: () => ({}),
    },

    // One-time password reset authorization
    passwordResetTokenHash: {
      type: String,
      default: null,
    },

    // Quiz statistics
    xp: {
      type: Number,
      default: 0,
    },

    quizzesPlayed: {
      type: Number,
      default: 0,
    },

    accuracy: {
      type: Number,
      default: 0,
    },

    currentStreak: {
      type: Number,
      default: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
    },

    lastQuizDate: {
      type: String,
      default: null,
    },

    // Player achievements
    rewards: {
      type: [String],
      default: [],
    },

    // Player ranking
rank: {
  type: String,
  default: "Bronze",
},

rankLevel: {
  type: String,
  default: "V",
},

coins: {
  type: Number,
  default: 0,
},
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
