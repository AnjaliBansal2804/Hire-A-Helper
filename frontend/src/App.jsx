import React, {useEffect} from 'react';
import { Link , useNavigate} from 'react-router-dom';

const App = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/feed", { replace: true });
    }
  }, [navigate]);

  return (
    <div className="flex flex-col lg:flex-row max-h-screen bg-white text-gray-800">

      {/* Left Section - Image Background */}
      <div className="relative w-full lg:w-1/2 bg-purple-900 overflow-hidden flex items-center justify-center p-4 lg:p-10">
        {/* Replace with your image and make sure it's in the public folder */}
        <img
          src="/img2.png"
          alt="HireHelper Illustration"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        {/* You can add a text overlay if needed, as per the mockup */}
        <div className="relative z-10 text-white text-center">
          <h1 className="text-4xl lg:text-5xl font-bold">HireHelper</h1>
        </div>
      </div>

      {/* Right Section - Content */}
      <div className="w-full lg:w-1/2 flex flex-col items-start justify-center p-8 md:p-16 lg:p-20">
        <div className="w-full max-w-lg mx-auto">
          {/* Top navigation/logo */}
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-purple-700">Hire-a-Helper</span>
            </div>
            <Link 
              to="/signin" 
              className="py-2 px-6 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition duration-300"
            >
              Sign in / Register
            </Link>
          </div>

          {/* Main heading and description */}
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 mb-4">
              GET <span className="text-purple-600">HELP</span> FOR ANY TASK RIGHT NOW!
            </h2>
            <p className="text-lg text-gray-600">
              HireHelper connects you with skilled individuals ready to assist with anything, from everyday chores to specialized projects. Get reliable help, stress-free.
            </p>
          </div>
          
          {/* Call-to-action */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Ready to Get Started?</h3>
            <p className="text-gray-600">
              Whether you need a helping hand or want to offer your skills, <span className="italic">HireHelper</span> is your community.
            </p>
          </div>

          {/* Call-to-action button */}
          <Link 
            to="/signup" 
            className="inline-block py-3 px-8 bg-purple-600 text-white text-lg rounded-md hover:bg-purple-700 transition duration-300"
          >
            Join HireHelper today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default App;
