import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Swal from 'sweetalert2';

const SignUp = () => {
  const navigate = useNavigate();

  const toast = (icon, title) => {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon,
        title,
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
    };

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      localStorage.setItem('pendingOtpEmail', form.email);
      localStorage.setItem('otpFlow', 'signup');
      localStorage.removeItem('passwordResetToken');
      toast("error", "Registration Failed")
      localStorage.setItem('signupEmail', form.email);
      toast("success", "Registration Successfull")
      navigate('/verify-otp', {
        state: { email: form.email, flow: 'signup', alreadySent: false },
      });
      toast("Warning", "Verify Otp")
    } catch (err) {
      setError(err.message);
      toast("error", `${err.message}`)

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-900 font-heading">
        Join the Community
      </h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">*First name</label>
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">*Last name</label>
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md"
          />
        </div>
        

        <div>
          <label className="block text-sm font-medium text-gray-700">*Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">*Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md"
          />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        
        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md text-white bg-purple-600 hover:bg-purple-700"
          disabled={loading}
        >
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>
      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600">Already have an account? </span>
        <Link to="/signin" className="text-purple-600 hover:underline font-medium">
          Sign In
        </Link>
      </div>
    </AuthLayout>
  );
};

export default SignUp;