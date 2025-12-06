import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const NewPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const stateEmail = location.state?.email;
  const stateResetToken = location.state?.resetToken;
  const email = stateEmail || localStorage.getItem('pendingOtpEmail') || 'your account';
  const resetToken = stateResetToken || localStorage.getItem('passwordResetToken') || '';

  const [form, setForm] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (stateResetToken) {
      localStorage.setItem('passwordResetToken', stateResetToken);
    }
    if (stateEmail) {
      localStorage.setItem('pendingOtpEmail', stateEmail);
    }
  }, [stateEmail, stateResetToken]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setMessage('');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!resetToken) {
      setError('Reset token missing. Please restart the password reset process.');
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resetToken,
          newPassword: form.newPassword,
          confirmPassword: form.confirmPassword
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Password reset failed.');
      }

      setMessage('Password successfully reset! Redirecting to Sign In...');
      localStorage.removeItem('passwordResetToken');
      localStorage.removeItem('pendingOtpEmail');
      localStorage.removeItem('otpFlow');
      setTimeout(() => {
        navigate('/signin');
      }, 1500);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred during password reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-900 font-heading">
        New Password
      </h2>
      <p className="text-center text-sm mb-6 text-gray-600">
        Enter and confirm your new password for {email}.
      </p>

      <form className="space-y-6 py-10" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
            Enter New Password
          </label>
          <input
            id="newPassword"
            type="password"
            name="newPassword"
            placeholder="Enter New Password"
            value={form.newPassword}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md 
                       focus:border-purple-500 focus:ring focus:ring-purple-500 focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
            Re Enter New Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Re Enter New Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md 
                       focus:border-purple-500 focus:ring focus:ring-purple-500 focus:ring-opacity-50"
          />
        </div>

        {error && <div className="text-red-600 text-sm text-center">{error}</div>}
        {message && <div className="text-green-600 text-sm text-center">{message}</div>}

        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md text-white bg-purple-600 hover:bg-purple-700 
                     transition duration-150 ease-in-out font-medium mt-4 cursor-pointer 
                     disabled:bg-purple-400 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? 'Confirming...' : 'Confirm'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default NewPassword;
