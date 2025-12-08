// frontend/src/components/auth/OTPVerification.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { Form, Button, Alert } from "react-bootstrap";
import { verifyOTP, clearError } from "../../redux/slices/authSlice";
import { resendOTP } from "../../services/authService";
import { toast } from "react-toastify";

const OTPVerification = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, registrationEmail } = useSelector((state) => state.auth);

  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(0);
  const email = location.state?.email || registrationEmail;

  useEffect(() => {
    if (!email) {
      navigate("/register");
    }
  }, [email, navigate]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast.error("Please enter 6-digit OTP");
      return;
    }

    const result = await dispatch(verifyOTP({ email, otp }));
    
    if (result.type === "auth/verifyOTP/fulfilled") {
      toast.success("Email verified successfully!");
      navigate("/dashboard");
    }
  };

  const handleResend = async () => {
    try {
      await resendOTP(email);
      toast.success("OTP sent to your email");
      setCountdown(60);
    } catch (error) {
      toast.error("Failed to resend OTP");
    }
  };

  return (
    <div className="auth-form">
      <div className="auth-header">
        <h2>Verify Your Email 📧</h2>
        <p>We've sent a 6-digit code to</p>
        <p className="fw-bold">{email}</p>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={onSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Enter OTP Code</Form.Label>
          <Form.Control
            type="text"
            value={otp}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 6);
              setOtp(value);
              if (error) dispatch(clearError());
            }}
            placeholder="000000"
            maxLength="6"
            className="text-center otp-input"
            style={{ fontSize: "2rem", letterSpacing: "1rem" }}
          />
        </Form.Group>

        <Button
          type="submit"
          variant="primary"
          className="w-100 mb-3"
          disabled={loading || otp.length !== 6}
        >
          {loading ? "Verifying..." : "Verify Email"}
        </Button>

        <div className="text-center">
          {countdown > 0 ? (
            <p className="text-muted">
              Resend OTP in {countdown}s
            </p>
          ) : (
            <Button variant="link" onClick={handleResend}>
              Resend OTP
            </Button>
          )}
        </div>
      </Form>
    </div>
  );
};

export default OTPVerification;