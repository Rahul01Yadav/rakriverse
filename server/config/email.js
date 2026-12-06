
const sendOTPEmail = async (email, otp, purpose = "registration") => {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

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

  const htmlContent = `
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
  `;

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",

    headers: {
      "accept": "application/json",
      "api-key": apiKey,
      "content-type": "application/json"
    },

    body: JSON.stringify({
      sender: {
        name: "RAKRIVERSE",
        email: "rakriverse@gmail.com"
      },

      to: [
        {
          email: email
        }
      ],

      subject: subject,
      htmlContent: htmlContent
    })
  });

  const result = await response.json();

  if (!response.ok) {
    console.error("BREVO EMAIL ERROR:", {
      status: response.status,
      message: result.message,
      code: result.code
    });

    throw new Error(
      result.message || "Brevo failed to send the email."
    );
  }

  console.log("OTP EMAIL SENT SUCCESSFULLY:", {
    messageId: result.messageId,
    recipient: email
  });

  return result;
};

module.exports = {
  sendOTPEmail
};
