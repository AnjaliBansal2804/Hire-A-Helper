import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

  const handleChange = e => {
    setEmail(e.target.value);
    setError('');
    setMessage('');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (loading || resendTimer > 0) return;

    setLoading(true);

    try {
      const otpData = JSON.parse(localStorage.getItem('otpMeta') || '{}');
      const now = Date.now();

      if (otpData[email] && now - otpData[email].timestamp < 10 * 60 * 1000) {
        setMessage('OTP already sent recently. Redirecting to verification...');
        localStorage.setItem('pendingOtpEmail', email);
        localStorage.setItem('otpFlow', 'passwordReset');
        navigate('/verify-otp', { state: { email, alreadySent: true, flow: 'passwordReset' } });
        return;
      }

      const res = await fetch('http://localhost:5000/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Email not registered. Please sign up first.');

      const updatedOtpMeta = { ...otpData, [email]: { timestamp: now } };
      localStorage.setItem('otpMeta', JSON.stringify(updatedOtpMeta));

      localStorage.setItem('pendingOtpEmail', email);
      localStorage.setItem('otpFlow', 'passwordReset');
      localStorage.removeItem('passwordResetToken');
      setResendTimer(60);
      setMessage('OTP sent successfully! Check your email and verify the code.');
      navigate('/verify-otp', { state: { email, alreadySent: false, flow: 'passwordReset' } });
    } catch (err) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getButtonText = () => {
    if (loading) return 'Sending OTP...';
    if (resendTimer > 0) return `Resend OTP (${resendTimer}s)`;
    const isResend = message.includes('OTP sent successfully');
    return isResend ? 'Resend OTP' : 'Send OTP';
  };

  const isButtonDisabled = loading || resendTimer > 0;

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-900 font-heading">
        Forgot Password
      </h2>
      <p className="text-center text-sm mb-6 text-gray-600">
        Enter a registered email to receive a password reset code.
      </p>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter a registered mail"
            value={email}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:border-purple-500 focus:ring focus:ring-purple-500 focus:ring-opacity-50"
          />
        </div>
        
       

        {error && <div className="text-red-600 text-sm text-center">{error}</div>}
        {message && <div className="text-green-600 text-sm text-center">{message}</div>}

<button
  type="submit"
  className="w-full py-2 px-4 rounded-md text-white bg-purple-600 hover:bg-purple-700 transition duration-150 ease-in-out font-medium mt-4 disabled:bg-purple-400 disabled:cursor-not-allowed cursor-pointer"
  disabled={isButtonDisabled}
>
  {getButtonText()}
</button>

      </form>
      
      <div className="mt-6 text-center">
        <span className="text-sm text-gray-600">Remember your password? </span>
        <Link to="/signin" className="text-purple-600 hover:underline font-medium">
          Sign In
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
