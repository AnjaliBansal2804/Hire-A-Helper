import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const SignIn = () => {
  const navigate = useNavigate(); 

 
  const handleSubmit = (e) => {
    e.preventDefault();
   
    console.log("User logged in successfully!");
    navigate('/feed'); 
  };

  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-900 font-heading">
        Welcome Back
      </h2>

      {/* ✅ Step 3: Attach handleSubmit */}
      <form className="space-y-4 py-10" onSubmit={handleSubmit}> 
        <div>
          <label className="block text-sm font-medium text-gray-700">Email*</label>
          <input
            type="email"
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Password*</label>
          <input
            type="password"
            required
            className="mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500"
          />

          <Link
            to="/verify-otp"
            className="text-xs text-purple-600 hover:underline mt-1 block text-right"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        >
          Sign In
        </button>
      </form>

      <br />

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
