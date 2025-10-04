import React from 'react';
import Picture from "../components/picture" ;
import LoginForm from "../components/loginform";

function SignIn() {
  return(
  
    <div className = "flex justify-center items-center bg-white min-h-screen py-4 px-2">
        <div className="flex flex-col md:flex-row md:shadow-2xl rounded-4xl bg-purple-300 max-w-4xl w-full overflow-hidden">
            <Picture />
            <LoginForm />
        </div>
    </div>
  )
}

export default SignIn;