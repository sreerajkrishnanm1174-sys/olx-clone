// VerifyEmail.jsx
import React, { useEffect, useState } from "react";
import { auth } from "../firebase/config";
import { sendEmailVerification } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function VerifyEmail() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const user = auth.currentUser;

  // 🔁 Auto-check every 3 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      await user.reload();

      if (user.emailVerified) {
        clearInterval(interval);
        alert("Email verified successfully!");
        navigate("/verify-email");;
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [user, navigate]);

  // 🔁 Resend email
  const resendEmail = async () => {
    try {
      setLoading(true);
      await sendEmailVerification(user);
      alert("Verification email resent!");
      setLoading(false);
    } catch (err) {
      console.log(err.message);
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Verify Your Email</h2>
      <p>Please check your inbox and verify your email.</p>

      <button onClick={resendEmail} disabled={loading}>
        {loading ? "Sending..." : "Resend Email"}
      </button>
    </div>
  );
}