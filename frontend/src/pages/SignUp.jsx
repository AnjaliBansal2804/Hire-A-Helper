import React from 'react';
import { Link, useNavigate } from 'react-router-dom';  // ✅ Added useNavigate import
import AuthLayout from '../components/AuthLayout';

const SignUp = () => {
  const navigate = useNavigate(); // ✅ Step 1: Hook for navigation

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User signed up successfully!");
    navigate('/feed'); // ✅ Redirect to feed page
  }; // ✅ Added missing closing brace

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-900 font-heading">
        Join the Community
      </h2>

      {/* ✅ Added onSubmit to your form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">*First name</label>
          <input
            type="text"
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">*Last name</label>
          <input
            type="text"
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">*Email</label>
          <input
            type="email"
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">*Password</label>
          <input
            type="password"
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        >
          Sign Up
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
