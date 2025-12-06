import React, { useState , useEffect} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Swal from 'sweetalert2';

const SignIn = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // If user is already logged in, redirect away from login page
      navigate("/feed", { replace: true });
    }
  }, [navigate]);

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

  // Handle input changes
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast("success", "Successfull")
      navigate('/feed');
    } catch (err) {
      toast("error", "Something Went Wrong.")
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-900 font-heading">
        Welcome Back
      </h2>
      <form className="space-y-4 py-10" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email*</label>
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
          <label className="block text-sm font-medium text-gray-700">Password*</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md"
          />
          <Link
            to="/forgot-password" // <-- Corrected Link
            className="text-xs text-purple-600 hover:underline mt-1 block text-right"
          >
            Forgot password?
          </Link>
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md text-white bg-purple-600 hover:bg-purple-700 transition duration-150 ease-in-out"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600">Don't have an account? </span>
        <Link to="/signup" className="text-purple-600 hover:underline font-medium">
          Sign Up
        </Link>
      </div>
    </AuthLayout>
  );
};

export default SignIn;
