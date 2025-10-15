import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const VerifyOTP = () => {
  const navigate = useNavigate();
  
  const [email] = useState(localStorage.getItem('signupEmail') || '');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleOtpChange = (idx, value) => {
    if (!/^[0-9]{0,1}$/.test(value)) return; 
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
   
    if (value && idx < 5) {
      document.getElementById(`otp-${idx + 1}`).focus();
    } else if (!value && idx > 0) {
      document.getElementById(`otp-${idx - 1}`).focus();
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const code = otp.join('');
    if (code.length !== 6 || !/^[0-9]+$/.test(code)) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/users/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'OTP verification failed');
      setSuccess('OTP verified! You can now sign in.');
      
      localStorage.removeItem('signupEmail');
      setTimeout(() => navigate('/signin'), 1200); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-purple-900 font-heading text-center">
        Verify OTP
      </h2>
      <p className="text-sm text-gray-600 mb-6 text-center">
        Enter code sent to <span className="font-semibold">{email && (
          <span className="bg-purple-100 rounded px-1">{email}</span>
        )}</span>
      </p>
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
          className="w-full py-2 px-4 rounded-md text-white bg-purple-600 hover:bg-purple-700"
          disabled={loading}
        >
          {loading ? 'Verifying...' : 'Verify and Proceed'}
        </button>
      </form>
      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600">Didn't receive OTP? </span>
        
        <Link to="#" className="text-purple-600 hover:underline font-medium">
          Resend
        </Link>
      </div>
    </AuthLayout>
  );
};

export default VerifyOTP;