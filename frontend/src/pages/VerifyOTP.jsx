import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const VerifyOTP = () => {
  return (
    <AuthLayout image="/img1.png">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-purple-900 font-heading text-center">Verify OTP</h2>
      <p className="text-sm text-gray-600 mb-6 text-center">Enter code sent to **********hjk@gmail.com</p>
      
      {/* Adding py-10 for extra vertical padding to visually match the height of the taller SignUp form */}
      <form className="space-y-6 py-10"> 
        <div className="flex justify-center space-x-2">
          {/* OTP fields (6 boxes as previously requested) */}
          <input type="text" maxLength="1" className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500" />
          <input type="text" maxLength="1" className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500" />
          <input type="text" maxLength="1" className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500" />
          <input type="text" maxLength="1" className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500" />
          <input type="text" maxLength="1" className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500" />
          <input type="text" maxLength="1" className="w-10 h-12 text-center text-xl border-2 border-gray-300 rounded-md focus:border-purple-500 focus:ring-purple-500" />
        </div>
        <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">Verify and Proceed</button>
      </form>
      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600">Didn't receive OTP? </span>
        <Link to="#" className="text-purple-600 hover:underline font-medium">Resend</Link>
      </div>
    </AuthLayout>
  );
};

export default VerifyOTP;