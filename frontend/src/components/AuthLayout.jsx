import React from 'react';

const AuthLayout = ({ image, children }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="flex flex-col w-full max-w-sm bg-white rounded-xl shadow-lg overflow-hidden md:max-w-4xl md:flex-row">
        
        {/* Image Section - Visible on All Screens, but positioned differently */}
        <div className="w-full h-auto relative bg-purple-600 rounded-t-xl md:rounded-none md:rounded-l-xl md:w-1/2">
          <img src={image} alt="HireHelper Community" className="w-full h-full object-cover rounded-t-xl md:rounded-none md:rounded-l-xl" />
        </div>

        {/* Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-purple-100 flex flex-col justify-center rounded-b-xl md:rounded-none md:rounded-r-xl">
          <div className="mx-auto w-full max-w-sm">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;