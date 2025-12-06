import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const navigationFlow = location.state?.flow;
  const storedFlow = localStorage.getItem('otpFlow');
  const flow = navigationFlow || storedFlow || 'signup';
  const isPasswordReset = flow === 'passwordReset';
  const email =
    location.state?.email ||
    localStorage.getItem('pendingOtpEmail') ||
    localStorage.getItem('signupEmail') ||
    '';
  const alreadySent = location.state?.alreadySent || false;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resendCooldown, setResendCooldown] = useState(alreadySent ? 60 : 0);
  const [infoMessage, setInfoMessage] = useState('');

  useEffect(() => {
    if (alreadySent) {
      setInfoMessage('OTP already sent recently. Please check your email.');
    }

    if (email) {
      localStorage.setItem('pendingOtpEmail', email);
    }

    if (flow) {
      localStorage.setItem('otpFlow', flow);
    }

    let timer;
    if (resendCooldown > 0) {
      timer = setInterval(() => setResendCooldown(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [alreadySent, email, flow, resendCooldown]);

  const handleOtpChange = (idx, value) => {
    if (!/^[0-9]{0,1}$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
    if (value && idx < 5) document.getElementById(`otp-${idx + 1}`).focus();
    else if (!value && idx > 0) document.getElementById(`otp-${idx - 1}`).focus();
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!email) {
      setError('Missing email context for OTP verification. Please restart the process.');
      return;
    }
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      const endpoint = isPasswordReset
        ? 'http://localhost:5000/api/users/verify-password-reset-otp'
        : 'http://localhost:5000/api/users/verify-otp';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'OTP verification failed');
      if (isPasswordReset) {
        if (!data.resetToken) {
          throw new Error('Reset token not received. Please request a new OTP.');
        }
        localStorage.setItem('passwordResetToken', data.resetToken);
        localStorage.setItem('pendingOtpEmail', email);
        setSuccess('OTP verified! You can set your new password now.');
        setTimeout(() => {
          navigate('/new-password', {
            state: { email, resetToken: data.resetToken },
          });
        }, 800);
      } else {
        setSuccess('OTP verified! You can now sign in.');
        localStorage.removeItem('pendingOtpEmail');
        localStorage.removeItem('otpFlow');
        localStorage.removeItem('passwordResetToken');
        localStorage.removeItem('signupEmail');
        setTimeout(() => navigate('/signin'), 1200);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setError('');
    setSuccess('');
    if (!email) {
      setError('Missing email context for OTP resend. Please restart the process.');
      return;
    }
    if (!isPasswordReset) {
      setInfoMessage('If your OTP expired, please restart the signup process to receive a new one.');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to resend OTP');
      setSuccess('New OTP sent successfully!');
      setResendCooldown(60);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-purple-900 font-heading text-center">
        Verify OTP
      </h2>
      <p className="text-sm text-gray-600 mb-6 text-center">
        Enter code sent to{' '}
        <span className="font-semibold">
          {email && <span className="bg-purple-100 rounded px-1">{email}</span>}
        </span>
      </p>
      {infoMessage && <div className="text-blue-600 text-sm text-center mb-2">{infoMessage}</div>}
      <form className="space-y-6 py-10" onSubmit={handleSubmit}>
        <div className="flex justify-center space-x-2">
          {otp.map((d, idx) => (
            <input
              key={idx}
              id={`otp-${idx}`}
              type="text"
              maxLength="1"
              className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500"
              value={otp[idx]}
              onChange={e => handleOtpChange(idx, e.target.value)}
            />
          ))}
        </div>
        {error && <div className="text-red-600 text-sm text-center">{error}</div>}
        {success && <div className="text-green-600 text-sm text-center">{success}</div>}

        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md text-white bg-purple-600 hover:bg-purple-700 transition duration-150 ease-in-out cursor-pointer disabled:bg-purple-400 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? 'Verifying...' : 'Verify and Proceed'}
        </button>
      </form>

      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600">Didn't receive OTP? </span>
        <button
          onClick={handleResend}
          disabled={resendCooldown > 0 || (!isPasswordReset && infoMessage)}
          className={`text-purple-600 hover:underline font-medium ${
            resendCooldown > 0 || (!isPasswordReset && infoMessage)
              ? 'cursor-not-allowed opacity-50'
              : 'cursor-pointer'
          }`}
        >
          {resendCooldown > 0
            ? `Resend OTP (${resendCooldown}s)`
            : isPasswordReset
            ? 'Resend OTP'
            : 'Request New OTP'}
        </button>
      </div>
    </AuthLayout>
  );
};

export default VerifyOTP;
