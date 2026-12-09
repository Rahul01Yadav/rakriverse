
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  registerUser,
  verifyRegistrationOTP,
  resendRegistrationOTP,
  loginUser,
  forgotPassword,
  verifyResetOTP,
  resetPassword,
  changePassword,
  updateProfile,
  saveQuizResult
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/verify-registration-otp", verifyRegistrationOTP);
router.post("/resend-registration-otp", resendRegistrationOTP);

router.post("/login", loginUser);

router.post("/forgot-password", forgotPassword);
router.post("/verify-reset-otp", verifyResetOTP);
router.post("/reset-password", resetPassword);

router.put("/change-password", protect, changePassword);
router.put("/profile", protect, updateProfile);

router.get("/me", protect, (req, res) => {
  res.status(200).json({
    message: "Authenticated successfully!",
    user: req.user
  });
});

router.post("/quiz-result", protect, saveQuizResult);

module.exports = router;
